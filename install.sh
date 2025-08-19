#!/bin/bash

echo "🚀 Setting up Maize Excel Viewer React Native App (Expo 53)..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18 or higher is required for Expo 53. Current version: $(node -v)"
    echo "   Please update Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ npm version: $(npm -v)"
echo ""

# Install Expo CLI globally if not already installed
if ! command -v expo &> /dev/null; then
    echo "📦 Installing Expo CLI globally..."
    npm install -g @expo/cli
    echo ""
fi

echo "✅ Expo CLI version: $(expo --version)"
echo ""

# Install project dependencies
echo "📦 Installing project dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "🎉 Setup complete! You can now run the app:"
    echo ""
    echo "   npm start    # Start the development server"
    echo "   npm run ios  # Run on iOS Simulator"
    echo "   npm run android # Run on Android Emulator"
    echo ""
    echo "📱 To run on your physical device:"
    echo "   1. Install 'Expo Go' app from App Store/Play Store"
    echo "   2. Run 'npm start' and scan the QR code"
    echo ""
    echo "🔧 Note: This app uses Expo 53 with expo-router for modern navigation"
    echo "📚 For more information, check the README.md file"
else
    echo "❌ Failed to install dependencies. Please check the error messages above."
    exit 1
fi
