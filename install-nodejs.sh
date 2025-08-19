#!/bin/bash

echo "🚀 Node.js Installation Helper for Maize Excel Viewer"
echo "=================================================="
echo ""

# Check if Node.js is already installed
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo "✅ Node.js is already installed: $NODE_VERSION"
    
    # Check if version is compatible
    NODE_MAJOR=$(echo $NODE_VERSION | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_MAJOR" -ge 18 ]; then
        echo "✅ Version is compatible with Expo 53"
        echo ""
        echo "🎉 You're all set! You can now run:"
        echo "   ./install.sh"
        exit 0
    else
        echo "❌ Version $NODE_VERSION is too old. Expo 53 requires Node.js 18+"
        echo "   Please update Node.js to continue."
    fi
else
    echo "❌ Node.js is not installed"
fi

echo ""
echo "📋 Installation Options:"
echo ""

echo "1️⃣ **Official Installer (Recommended for beginners):"
echo "   • Go to: https://nodejs.org/"
echo "   • Download LTS version (18.x or higher)"
echo "   • Run the installer"
echo "   • Restart your terminal"
echo ""

echo "2️⃣ **Homebrew (if you have it installed):"
echo "   brew install node"
echo ""

echo "3️⃣ **NVM (Node Version Manager):"
echo "   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash"
echo "   # Restart terminal, then:"
echo "   nvm install --lts"
echo "   nvm use --lts"
echo ""

echo "🔧 **After Installation:"
echo "   • Restart your terminal"
echo "   • Verify with: node --version"
echo "   • Then run: ./install.sh"
echo ""

echo "📚 **Need Help?**
echo "   • Node.js: https://nodejs.org/docs/"
echo "   • Expo: https://docs.expo.dev/"
echo ""

echo "🎯 Quick Start (after Node.js is installed):"
echo "   ./install.sh"
