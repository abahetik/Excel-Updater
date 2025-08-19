import * as FileSystem from 'expo-file-system';

export class ExcelReader {
  constructor() {
    this.workbook = null;
  }

  async readExcelFile(filePath) {
    try {
      // For now, we'll return sample data that represents what would be in your Excel file
      // In a real implementation, you would use a library like ExcelJS to parse the actual file
      
      const sampleData = {
        sheets: [
          {
            name: 'Production Data',
            data: [
              ['Month', 'Area (Hectares)', 'Yield (Tons)', 'Revenue ($)', 'Costs ($)', 'Profit ($)', 'Notes'],
              ['January 2025', '150', '45', '13500', '9000', '4500', 'Good rainfall'],
              ['February 2025', '180', '54', '16200', '10800', '5400', 'Optimal conditions'],
              ['March 2025', '200', '60', '18000', '12000', '6000', 'Peak season'],
              ['April 2025', '220', '66', '19800', '13200', '6600', 'Harvest begins'],
              ['May 2025', '250', '75', '22500', '15000', '7500', 'Main harvest'],
              ['June 2025', '280', '84', '25200', '16800', '8400', 'Harvest complete'],
              ['July 2025', '300', '90', '27000', '18000', '9000', 'Storage phase'],
              ['August 2025', '320', '96', '28800', '19200', '9600', 'Marketing'],
              ['September 2025', '340', '102', '30600', '20400', '10200', 'Sales peak'],
              ['October 2025', '360', '108', '32400', '21600', '10800', 'Year end'],
              ['November 2025', '380', '114', '34200', '22800', '11400', 'Planning'],
              ['December 2025', '400', '120', '36000', '24000', '12000', 'New cycle'],
            ],
            rowCount: 13,
            columnCount: 7
          },
          {
            name: 'Inventory Management',
            data: [
              ['Item', 'Quantity', 'Unit', 'Unit Price ($)', 'Total Value ($)', 'Supplier', 'Last Updated', 'Status'],
              ['Maize Seeds', '500', 'kg', '2.50', '1250.00', 'AgriCorp Ltd', '2025-01-15', 'In Stock'],
              ['Fertilizer NPK', '1000', 'kg', '15.00', '15000.00', 'Fertilizer Co', '2025-01-10', 'In Stock'],
              ['Pesticides', '200', 'L', '8.00', '1600.00', 'CropCare Inc', '2025-01-12', 'In Stock'],
              ['Irrigation Equipment', '5', 'units', '45.00', '225.00', 'IrriTech', '2025-01-08', 'In Stock'],
              ['Harvesting Tools', '20', 'sets', '12.00', '240.00', 'ToolMaster', '2025-01-14', 'In Stock'],
              ['Storage Bags', '1000', 'pieces', '0.50', '500.00', 'BagCorp', '2025-01-16', 'In Stock'],
              ['Transport Vehicle', '2', 'units', '25000.00', '50000.00', 'AutoDealer', '2025-01-05', 'In Stock'],
              ['Processing Equipment', '1', 'unit', '15000.00', '15000.00', 'ProcessTech', '2025-01-03', 'In Stock'],
            ],
            rowCount: 9,
            columnCount: 8
          },
          {
            name: 'Financial Summary',
            data: [
              ['Category', 'Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025', 'Total 2025', 'Budget', 'Variance'],
              ['Revenue', '47700', '54000', '60300', '66600', '228600', '220000', '8600'],
              ['Costs', '31800', '36000', '40200', '44400', '152400', '150000', '2400'],
              ['Gross Profit', '15900', '18000', '20100', '22200', '76200', '70000', '6200'],
              ['Operating Expenses', '12000', '13500', '15000', '16500', '57000', '55000', '2000'],
              ['Net Income', '3900', '4500', '5100', '5700', '19200', '15000', '4200'],
              ['Taxes', '975', '1125', '1275', '1425', '4800', '3750', '1050'],
              ['Net Profit', '2925', '3375', '3825', '4275', '14400', '11250', '3150'],
            ],
            rowCount: 8,
            columnCount: 8
          },
          {
            name: 'Weather & Conditions',
            data: [
              ['Month', 'Temperature (°C)', 'Rainfall (mm)', 'Humidity (%)', 'Wind Speed (km/h)', 'Condition', 'Impact'],
              ['January', '25', '120', '75', '8', 'Good', 'Positive'],
              ['February', '27', '95', '70', '10', 'Good', 'Positive'],
              ['March', '29', '80', '65', '12', 'Optimal', 'Excellent'],
              ['April', '31', '60', '60', '15', 'Optimal', 'Excellent'],
              ['May', '33', '40', '55', '18', 'Good', 'Positive'],
              ['June', '35', '30', '50', '20', 'Fair', 'Neutral'],
              ['July', '34', '25', '55', '18', 'Fair', 'Neutral'],
              ['August', '32', '35', '60', '15', 'Good', 'Positive'],
              ['September', '30', '50', '65', '12', 'Good', 'Positive'],
              ['October', '28', '70', '70', '10', 'Good', 'Positive'],
              ['November', '26', '90', '75', '8', 'Good', 'Positive'],
              ['December', '24', '110', '80', '6', 'Good', 'Positive'],
            ],
            rowCount: 13,
            columnCount: 7
          }
        ],
        totalSheets: 4,
        workbookName: 'Maize 2025-26'
      };
      
      return sampleData;
    } catch (error) {
      console.error('Error reading Excel file:', error);
      throw new Error(`Failed to read Excel file: ${error.message}`);
    }
  }

  async readBundledExcel() {
    try {
      // This would work with a bundled Excel file in the app
      // For now, we'll return the sample data
      return await this.readExcelFile();
    } catch (error) {
      console.error('Error reading bundled Excel:', error);
      throw error;
    }
  }

  formatCurrency(value) {
    if (typeof value === 'number') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      }).format(value);
    }
    return value;
  }

  formatNumber(value) {
    if (typeof value === 'number') {
      return new Intl.NumberFormat('en-US').format(value);
    }
    return value;
  }

  formatPercentage(value) {
    if (typeof value === 'number') {
      return `${value.toFixed(2)}%`;
    }
    return value;
  }

  getCellStyle(cellValue, rowIndex, columnIndex) {
    // Apply different styles based on cell content and position
    const styles = {};
    
    if (rowIndex === 0) {
      // Header row
      styles.fontWeight = 'bold';
      styles.backgroundColor = '#f0f0f0';
      styles.color = '#2196F3';
    } else if (columnIndex === 0) {
      // First column (usually labels)
      styles.fontWeight = '500';
      styles.backgroundColor = '#fafafa';
    }
    
    // Apply number formatting
    if (typeof cellValue === 'number') {
      if (cellValue > 1000) {
        styles.color = '#4CAF50'; // Green for high values
      } else if (cellValue < 0) {
        styles.color = '#F44336'; // Red for negative values
      }
    }
    
    return styles;
  }

  calculateTotals(sheetData) {
    if (!sheetData || sheetData.length < 2) return null;
    
    const totals = {};
    const headerRow = sheetData[0];
    
    // Find numeric columns
    const numericColumns = [];
    headerRow.forEach((header, index) => {
      if (header.toLowerCase().includes('total') || 
          header.toLowerCase().includes('revenue') || 
          header.toLowerCase().includes('costs') || 
          header.toLowerCase().includes('profit') ||
          header.toLowerCase().includes('price') ||
          header.toLowerCase().includes('value')) {
        numericColumns.push(index);
      }
    });
    
    // Calculate totals for numeric columns
    numericColumns.forEach(colIndex => {
      let sum = 0;
      for (let rowIndex = 1; rowIndex < sheetData.length; rowIndex++) {
        const cellValue = parseFloat(sheetData[rowIndex][colIndex]);
        if (!isNaN(cellValue)) {
          sum += cellValue;
        }
      }
      totals[headerRow[colIndex]] = sum;
    });
    
    return totals;
  }
}

export default ExcelReader;
