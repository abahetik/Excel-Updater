# 🚀 Complete Setup Guide - Maize Excel Viewer

## 📋 Prerequisites Installation

### **Step 1: Install Node.js (Required First)**

Since you don't have Node.js installed, you'll need to install it first. Here are the options:

#### **Option A: Install via Official Installer (Recommended)**
1. Go to [https://nodejs.org/](https://nodejs.org/)
2. Download the **LTS version** (18.x or higher)
3. Run the installer and follow the setup wizard
4. Restart your terminal after installation

#### **Option B: Install via Homebrew (if you have it)**
```bash
# Install Homebrew first (if you don't have it)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node
```

#### **Option C: Install via NVM (Node Version Manager)**
```bash
# Install NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart terminal, then install Node.js
nvm install --lts
nvm use --lts
```

### **Step 2: Verify Installation**
After installing Node.js, verify it's working:
```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
```

## 🎯 Project Setup

### **Step 3: Install Expo CLI**
```bash
npm install -g @expo/cli
```

### **Step 4: Install Project Dependencies**
```bash
# Navigate to your project directory
cd "Mukul App"

# Install dependencies
npm install
```

### **Step 5: Start the Development Server**
```bash
npm start
```

## 📱 Running the App

### **On Physical Device (Easiest)**
1. Install "Expo Go" app from App Store (iOS) or Play Store (Android)
2. Run `npm start` in your terminal
3. Scan the QR code with your device's camera (iOS) or Expo Go app (Android)

### **On iOS Simulator**
```bash
npm run ios
```
*Requires Xcode on macOS*

### **On Android Emulator**
```bash
npm run android
```
*Requires Android Studio*

## 🔧 Troubleshooting

### **Common Issues:**

1. **"Node.js not found"**
   - Make sure you've installed Node.js and restarted your terminal
   - Check if Node.js is in your PATH

2. **"npm not found"**
   - Node.js installer should include npm
   - Try reinstalling Node.js

3. **"Permission denied"**
   ```bash
   # On macOS/Linux, you might need to use sudo
   sudo npm install -g @expo/cli
   ```

4. **"Port already in use"**
   ```bash
   # Kill the process using port 8081
   lsof -ti:8081 | xargs kill -9
   ```

5. **"Metro bundler error"**
   ```bash
   npm start -- --reset-cache
   ```

### **Node.js Version Issues:**
- **Expo 53 requires Node.js 18+**
- If you have an older version, update Node.js
- Use `nvm` to manage multiple Node.js versions

## 📊 What You'll See

Once everything is set up, the app will display:

- **4 Excel Sheets** with maize farming data:
  - Production Data (monthly metrics)
  - Inventory Management (supplies)
  - Financial Summary (quarterly data)
  - Weather & Conditions (environmental factors)

- **Features**:
  - Modern Material Design UI
  - Sheet navigation tabs
  - Responsive tables with scrolling
  - Sheet information display

## 🎉 Success Indicators

You'll know everything is working when:
1. ✅ `node --version` shows v18+
2. ✅ `npm --version` shows 9+
3. ✅ `expo --version` shows the CLI version
4. ✅ `npm install` completes without errors
5. ✅ `npm start` opens the Expo development server
6. ✅ You can see the QR code in your terminal

## 📞 Need Help?

- **Node.js Issues**: [Node.js Documentation](https://nodejs.org/docs/)
- **Expo Issues**: [Expo Documentation](https://docs.expo.dev/)
- **React Native**: [React Native Documentation](https://reactnative.dev/)

---

**🎯 Next Steps**: Once Node.js is installed, run the automatic setup script:
```bash
./install.sh
```

This will handle the rest of the project setup automatically!
