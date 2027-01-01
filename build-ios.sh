#!/usr/bin/env bash
# AQMS (MacSkua iOS) Sequential Unsigned IPA Builder
# Credits: auqw/skua (MIT), ArrowDev123/Skua (MIT), VibeSkua (MIT), Bonxie (MIT),
# Arglax/MVS (MIT), Ruffle (MIT/Apache-2.0), and skua-mugetsu (GPL-3.0).
# iOS port contributions: Wstratos & Nguyen Gia Bao.

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
RUST_DIR="${ROOT_DIR}/rust-core"
OUT_DIR="${ROOT_DIR}/out"
IPA_PATH="${OUT_DIR}/AQMS-iOS.ipa"
RUST_JOBS="${RUST_JOBS:-2}"
ADHOC_SIGN=0

for arg in "$@"; do
    case "${arg}" in
        --adhoc) ADHOC_SIGN=1 ;;
        -h|--help)
            echo "Usage: ./build-ios.sh [--adhoc]"
            exit 0
            ;;
    esac
done

mkdir -p "${OUT_DIR}"

if [[ -z "${JAVA_HOME:-}" && -d "${ROOT_DIR}/../.local/jdk-21/Contents/Home" ]]; then
    export JAVA_HOME="${ROOT_DIR}/../.local/jdk-21/Contents/Home"
    export PATH="${JAVA_HOME}/bin:${PATH}"
fi

echo "==> [1/3] Building libaqms_player.a (aarch64-apple-ios, release, -j ${RUST_JOBS})..."
cargo build --offline \
    --manifest-path "${RUST_DIR}/Cargo.toml" \
    --target aarch64-apple-ios \
    --release \
    -j "${RUST_JOBS}"

STATIC_LIB="${RUST_DIR}/target/aarch64-apple-ios/release/libaqms_player.a"
if [[ ! -f "${STATIC_LIB}" ]]; then
    echo "ERROR: Missing staticlib at ${STATIC_LIB}" >&2
    exit 1
fi
ls -lh "${STATIC_LIB}"

PROJECT_PATH="${ROOT_DIR}/ios-app/AQMS.xcodeproj"
if [[ ! -d "${PROJECT_PATH}" ]]; then
    echo "==> No Xcode project found at ${PROJECT_PATH}."
    echo "    Run: xcodegen generate --spec ios-app/project.yml --project ios-app"
    exit 1
fi

echo "==> [2/3] Building AQMS.app (iphoneos, Release, unsigned)..."
xcodebuild build \
    -project "${PROJECT_PATH}" \
    -target "AQMS" \
    -configuration Release \
    -sdk iphoneos \
    OBJROOT="${OUT_DIR}/ObjRoot" \
    SYMROOT="${OUT_DIR}/BuildProducts" \
    -jobs 2 \
    CLANG_MODULE_CACHE_PATH=/tmp/aqms-modcache \
    CODE_SIGNING_ALLOWED=NO \
    CODE_SIGNING_REQUIRED=NO \
    CODE_SIGN_IDENTITY=""

echo "==> [3/3] Packaging IPA..."
APP_BUNDLE="${OUT_DIR}/BuildProducts/Release-iphoneos/AQMS.app"
PAYLOAD_DIR="${OUT_DIR}/Payload"
rm -rf "${PAYLOAD_DIR}" "${IPA_PATH}"
mkdir -p "${PAYLOAD_DIR}"
cp -R "${APP_BUNDLE}" "${PAYLOAD_DIR}/"
if [[ "${ADHOC_SIGN}" -eq 1 ]]; then
    echo "==> Applying ad-hoc signature (PlayCover friendly)..."
    codesign --force --deep --sign - "${PAYLOAD_DIR}/AQMS.app"
fi
(cd "${OUT_DIR}" && zip -qry "${IPA_PATH}" Payload)
rm -rf "${PAYLOAD_DIR}"

ls -lh "${IPA_PATH}"
echo "==> Done! Sideload ${IPA_PATH} with PlayCover / SideStore / AltStore / Sideloadly."
