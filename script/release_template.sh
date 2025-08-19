#!/bin/bash

# === AutoDebrid Git Release Template ===
# 💡 Hướng dẫn:
# 1. cp release_template.sh release_v1.0.0.sh
# 2. Sửa VERSION và MESSAGE bên dưới
# 3. chmod +x release_v1.0.0.sh && ./release_v1.0.0.sh

# ✅ Thông tin phiên bản
VERSION="v1.0.0"
MESSAGE="🚀 First stable release of AutoDebrid ($VERSION)"

# === Di chuyển về thư mục gốc repo ===
cd "$(dirname "$0")/.." || {
  echo "❌ Không thể chuyển đến thư mục dự án"
  exit 1
}

# === Kiểm tra trạng thái git ===
echo "🔍 Checking git status..."
git status
sleep 1

# === Commit, tag và push ===
echo "🔁 Adding all changes..."
git add .

echo "📝 Creating commit..."
git commit -m "$MESSAGE"

echo "🏷️  Tagging $VERSION..."
git tag "$VERSION"

echo "📤 Pushing..."
git push origin main
git push origin "$VERSION"

echo "✅ Release $VERSION completed!"

# === (Optional) Ghi log vào CHANGELOG.md ===
# echo -e "\n## [$VERSION] - $(date +%Y-%m-%d)\n\n- $MESSAGE" >> CHANGELOG.md
# echo "📝 CHANGELOG.md updated."
