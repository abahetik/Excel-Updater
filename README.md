# Maize Excel Viewer - React Native App

A React Native mobile application that can display Excel sheets from Excel files, specifically designed to work with the "Maize 2025-26.xlsx" file.

## Features

- 📊 View multiple Excel sheets in a mobile-friendly format
- 🔄 Switch between different sheets easily
- 📱 Responsive table design with horizontal and vertical scrolling
- 🎨 Modern Material Design UI using React Native Paper
- 📁 Support for Excel file parsing (ExcelJS integration)
- 📈 Display sheet information (row count, column count)
- 🚀 Fast and efficient data rendering

## Screenshots

The app displays Excel data in a clean, organized table format with:
- Header row with column names
- Data rows with proper cell formatting
- Sheet navigation tabs
- Sheet information display
- Responsive design for different screen sizes

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development) or Android Studio (for Android development)

## Installation

1. **Clone or download the project files**
   ```bash
   # If you have the files locally, navigate to the project directory
   cd "Mukul App"
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   # or
   expo start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on your physical device

## Project Structure

```
Mukul App/
├── App.js                 # Main application component
├── utils/
│   └── excelParser.js    # Excel parsing utility using ExcelJS
├── package.json          # Dependencies and scripts
├── app.json             # Expo configuration
├── babel.config.js      # Babel configuration
├── metro.config.js      # Metro bundler configuration
└── README.md            # This file
```

## Key Components

### App.js
- Main application component
- Handles state management for Excel data
- Renders the UI components
- Manages sheet navigation

### excelParser.js
- ExcelJS integration for parsing Excel files
- Handles different cell types (text, numbers, dates, formulas)
- Provides methods for both bundled and external Excel files
- Error handling and data validation

## Dependencies

- **expo**: React Native development platform
- **react-native-paper**: Material Design components
- **exceljs**: Excel file parsing library
- **react-native-table-component**: Table rendering component
- **react-native-fs**: File system operations
- **react-native-document-picker**: File selection

## Usage

1. **View Excel Data**: The app automatically loads sample Excel data on startup
2. **Navigate Sheets**: Use the sheet tabs at the top to switch between different worksheets
3. **Scroll Tables**: Tables support both horizontal and vertical scrolling for large datasets
4. **View Sheet Info**: Each sheet displays row and column count information

## Customization

### Adding Real Excel File Support

To integrate with your actual "Maize 2025-26.xlsx" file:

1. **Bundle the Excel file**:
   - Place the Excel file in the `assets/` folder
   - Update the `parseBundledExcel` method in `excelParser.js`

2. **Enable file picking**:
   - Implement document picker functionality
   - Add file system permissions
   - Handle file upload and parsing

### Styling

- Modify the `styles` object in `App.js`
- Customize colors, fonts, and layout
- Adjust table cell dimensions and spacing

## Troubleshooting

### Common Issues

1. **Metro bundler errors**: Clear cache with `expo start -c`
2. **Dependency conflicts**: Delete `node_modules` and reinstall
3. **iOS build issues**: Ensure Xcode is properly configured
4. **Android build issues**: Check Android Studio and SDK setup

### Performance Tips

- Large Excel files may take time to parse
- Consider implementing pagination for very large datasets
- Use `useMemo` for expensive calculations
- Optimize table rendering for better performance

## Future Enhancements

- [ ] Real-time Excel file updates
- [ ] Data filtering and sorting
- [ ] Chart visualization
- [ ] Export functionality
- [ ] Offline data caching
- [ ] Multi-language support
- [ ] Dark mode theme

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues and questions:
- Check the troubleshooting section
- Review Expo documentation
- Search React Native community forums
- Create an issue in the project repository

---

**Note**: This app currently displays sample data. To view your actual Excel file, you'll need to implement file bundling or document picking functionality as described in the customization section.
