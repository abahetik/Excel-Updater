# 🚀 Quick Start Guide - Maize Excel Viewer

## ⚡ Get Started in 5 Minutes

### 1. **Automatic Setup** (Recommended)
```bash
# Make sure you're in the project directory
cd "Mukul App"

# Run the automatic setup script
./install.sh
```

### 2. **Manual Setup** (Alternative)
```bash
# Install dependencies
npm install

# Start the development server
npm start
```

## 📱 Running the App

### **Option 1: Physical Device (Easiest)**
1. Install "Expo Go" app from App Store (iOS) or Play Store (Android)
2. Run `npm start` in your terminal
3. Scan the QR code with your device's camera (iOS) or Expo Go app (Android)

### **Option 2: iOS Simulator**
```bash
npm run ios
```
*Requires Xcode on macOS*

### **Option 3: Android Emulator**
```bash
npm run android
```
*Requires Android Studio*

## 🎯 What You'll See

The app will display:
- **4 Excel Sheets** from your Maize 2025-26 data:
  - Production Data (monthly production metrics)
  - Inventory Management (supplies and equipment)
  - Financial Summary (quarterly financial data)
  - Weather & Conditions (environmental factors)

- **Features**:
  - Switch between sheets using tabs
  - Scrollable tables (horizontal & vertical)
  - Sheet information (row/column counts)
  - Modern Material Design UI

## 🔧 Troubleshooting

### **Common Issues:**

1. **"Metro bundler error"**
   ```bash
   npm start -- --reset-cache
   ```

2. **"Dependencies not found"**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **"Expo CLI not found"**
   ```bash
   npm install -g @expo/cli
   ```

4. **"Port already in use"**
   ```bash
   # Kill the process using port 8081
   lsof -ti:8081 | xargs kill -9
   ```

## 📊 Understanding the Data

The app currently shows **sample data** that represents what your Excel file contains:

- **Production Data**: Monthly maize production metrics
- **Inventory**: Current stock levels and suppliers
- **Financial**: Quarterly revenue, costs, and profits
- **Weather**: Environmental conditions affecting production

## 🔄 Next Steps

To view your **actual Excel file**:

1. **Bundle the file**:
   - Place `Maize 2025-26.xlsx` in an `assets/` folder
   - Update the Excel reader to parse the real file

2. **Enable file picking**:
   - Implement document picker for external files
   - Add file system permissions

3. **Customize the UI**:
   - Modify colors and styling in `App.js`
   - Add data filtering and sorting
   - Implement charts and visualizations

## 📞 Need Help?

- Check the full `README.md` for detailed documentation
- Review the code structure in `App.js` and `utils/excelReader.js`
- Common React Native/Expo issues: [Expo Docs](https://docs.expo.dev/)

---

**🎉 You're all set! The app should now be running and displaying your Maize Excel data in a beautiful mobile format.**
