#!/bin/bash

# === SSCP Study Hub Git Init Script ===
# 💡 Dùng cho lần khởi tạo Git đầu tiên
# 📌 Hướng dẫn:
# - Nếu dùng SSH:  REPO_URL="git@github.com:your-username/SSCP Study Hub.git"
# - Nếu dùng HTTPS: REPO_URL="https://github.com/your-username/SSCP Study Hub.git"
# - Thay your-username bằng tài khoản GitHub thật của anh

# ✅ Sửa dòng này theo repo của anh (HTTPS là dễ nhất)
REPO_URL="https://github.com/davidjse/SSCP-Study-Hub.git"

# === Di chuyển về thư mục gốc repo ===
cd "$(dirname "$0")/.." || {
  echo "❌ Không thể chuyển đến thư mục dự án"
  exit 1
}

# === Kiểm tra đã git init chưa ===
if [ -d ".git" ]; then
  echo "⚠️  Repo đã được khởi tạo rồi (.git tồn tại)"
  exit 0
fi

# === Init và cấu hình ===
echo "🔧 Khởi tạo Git repo..."
git init

echo "🔗 Thêm remote origin: $REPO_URL"
git remote add origin "$REPO_URL"

echo "📦 Add và commit lần đầu..."
git add .
git commit -m '🚀 Initial commit for SSCP Study Hub v1.0.0'

echo "🏷 Đặt branch chính là main"
git branch -M main

echo "📤 Push lên GitHub..."
git push -u origin main

echo "✅ Đã khởi tạo và đẩy repo SSCP Study Hub lên GitHub!"
