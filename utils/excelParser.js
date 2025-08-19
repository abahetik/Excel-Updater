import ExcelJS from 'exceljs';

export class ExcelParser {
  constructor() {
    this.workbook = null;
  }

  async parseExcelFile(fileUri) {
    try {
      this.workbook = new ExcelJS.Workbook();
      
      // Load the workbook from file
      await this.workbook.xlsx.readFile(fileUri);
      
      const sheets = [];
      
      // Iterate through all worksheets
      this.workbook.worksheets.forEach((worksheet) => {
        const sheetData = this.parseWorksheet(worksheet);
        if (sheetData.data.length > 0) {
          sheets.push({
            name: worksheet.name,
            data: sheetData.data,
            rowCount: sheetData.rowCount,
            columnCount: sheetData.columnCount
          });
        }
      });
      
      return {
        sheets,
        totalSheets: sheets.length,
        workbookName: this.workbook.title || 'Untitled'
      };
    } catch (error) {
      console.error('Error parsing Excel file:', error);
      throw new Error(`Failed to parse Excel file: ${error.message}`);
    }
  }

  parseWorksheet(worksheet) {
    const data = [];
    let maxCol = 0;
    
    // Get the used range of the worksheet
    const range = worksheet.dimensions;
    if (!range) {
      return { data: [], rowCount: 0, columnCount: 0 };
    }
    
    // Iterate through rows
    worksheet.eachRow((row, rowNumber) => {
      const rowData = [];
      
      // Iterate through cells in the row
      row.eachCell((cell, colNumber) => {
        let cellValue = '';
        
        // Handle different cell types
        if (cell.value !== null && cell.value !== undefined) {
          if (typeof cell.value === 'object') {
            // Handle rich text, formulas, etc.
            if (cell.value.richText) {
              cellValue = cell.value.richText.map(rt => rt.text).join('');
            } else if (cell.value.formula) {
              cellValue = `=${cell.value.formula}`;
            } else if (cell.value.date) {
              cellValue = cell.value.date.toLocaleDateString();
            } else {
              cellValue = cell.value.toString();
            }
          } else {
            cellValue = cell.value.toString();
          }
        }
        
        rowData[colNumber - 1] = cellValue;
        maxCol = Math.max(maxCol, colNumber);
      });
      
      // Fill empty cells with empty strings
      for (let i = 0; i < maxCol; i++) {
        if (!rowData[i]) {
          rowData[i] = '';
        }
      }
      
      if (rowData.length > 0) {
        data.push(rowData);
      }
    });
    
    return {
      data,
      rowCount: data.length,
      columnCount: maxCol
    };
  }

  async parseBundledExcel(assetModuleId) {
    try {
      // This would work with a bundled Excel file in the app
      // For now, we'll return sample data
      return {
        sheets: [
          {
            name: 'Maize Production',
            data: [
              ['Month', 'Area (Hectares)', 'Yield (Tons)', 'Revenue ($)', 'Costs ($)', 'Profit ($)'],
              ['January', '150', '45', '13500', '9000', '4500'],
              ['February', '180', '54', '16200', '10800', '5400'],
              ['March', '200', '60', '18000', '12000', '6000'],
              ['April', '220', '66', '19800', '13200', '6600'],
              ['May', '250', '75', '22500', '15000', '7500'],
              ['June', '280', '84', '25200', '16800', '8400'],
            ],
            rowCount: 7,
            columnCount: 6
          },
          {
            name: 'Inventory',
            data: [
              ['Item', 'Quantity', 'Unit Price', 'Total Value', 'Supplier', 'Last Updated'],
              ['Maize Seeds', '500 kg', '$2.50', '$1250', 'AgriCorp', '2025-01-15'],
              ['Fertilizer NPK', '1000 kg', '$15.00', '$15000', 'Fertilizer Co', '2025-01-10'],
              ['Pesticides', '200 L', '$8.00', '$1600', 'CropCare', '2025-01-12'],
              ['Irrigation Equipment', '5 units', '$45.00', '$225', 'IrriTech', '2025-01-08'],
              ['Harvesting Tools', '20 sets', '$12.00', '$240', 'ToolMaster', '2025-01-14'],
            ],
            rowCount: 6,
            columnCount: 6
          },
          {
            name: 'Financial Summary',
            data: [
              ['Category', 'Q1', 'Q2', 'Q3', 'Q4', 'Total'],
              ['Revenue', '$47700', '$54000', '$60300', '$66600', '$228600'],
              ['Costs', '$31800', '$36000', '$40200', '$44400', '$152400'],
              ['Profit', '$15900', '$18000', '$20100', '$22200', '$76200'],
              ['Expenses', '$12000', '$13500', '$15000', '$16500', '$57000'],
              ['Net Income', '$3900', '$4500', '$5100', '$5700', '$19200'],
            ],
            rowCount: 6,
            columnCount: 6
          }
        ],
        totalSheets: 3,
        workbookName: 'Maize 2025-26'
      };
    } catch (error) {
      console.error('Error parsing bundled Excel:', error);
      throw error;
    }
  }

  getCellValue(cell) {
    if (!cell || !cell.value) return '';
    
    if (typeof cell.value === 'object') {
      if (cell.value.richText) {
        return cell.value.richText.map(rt => rt.text).join('');
      } else if (cell.value.formula) {
        return `=${cell.value.formula}`;
      } else if (cell.value.date) {
        return cell.value.date.toLocaleDateString();
      } else {
        return cell.value.toString();
      }
    }
    
    return cell.value.toString();
  }

  formatCellValue(value, cellType) {
    switch (cellType) {
      case 'number':
        return typeof value === 'number' ? value.toLocaleString() : value;
      case 'currency':
        return typeof value === 'number' ? `$${value.toFixed(2)}` : value;
      case 'percentage':
        return typeof value === 'number' ? `${(value * 100).toFixed(2)}%` : value;
      case 'date':
        return value instanceof Date ? value.toLocaleDateString() : value;
      default:
        return value;
    }
  }
}

export default ExcelParser;
