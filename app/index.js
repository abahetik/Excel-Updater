import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Alert,
  Dimensions,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Button, Card, Title, Paragraph, FAB, Chip, Divider } from 'react-native-paper';
import ExcelReader from '../utils/excelReader';

const { width, height } = Dimensions.get('window');

export default function Home() {
  const [excelData, setExcelData] = useState(null);
  const [sheets, setSheets] = useState([]);
  const [currentSheet, setCurrentSheet] = useState(0);
  const [loading, setLoading] = useState(false);
  const [excelReader] = useState(new ExcelReader());

  useEffect(() => {
    // Load the bundled Excel file on app start
    loadBundledExcel();
  }, []);

  const loadBundledExcel = async () => {
    try {
      setLoading(true);
      const data = await excelReader.readBundledExcel();
      setExcelData(data);
      setSheets(data.sheets);
      setLoading(false);
    } catch (error) {
      console.error('Error loading Excel file:', error);
      setLoading(false);
      Alert.alert('Error', 'Failed to load Excel file');
    }
  };

  const pickExcelFile = async () => {
    try {
      setLoading(true);
      // This would work with document picker in a real app
      Alert.alert('Info', 'Document picker would open here in a real app');
      setLoading(false);
    } catch (error) {
      console.error('Error picking file:', error);
      setLoading(false);
      Alert.alert('Error', 'Failed to pick Excel file');
    }
  };

  const renderTable = (sheetData) => {
    if (!sheetData || sheetData.length === 0) return null;

    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.tableContainer}>
            {sheetData.map((row, rowIndex) => (
              <View key={rowIndex} style={styles.row}>
                {row.map((cell, cellIndex) => (
                  <View
                    key={cellIndex}
                    style={[
                      styles.cell,
                      rowIndex === 0 && styles.headerCell,
                      { width: Math.max(120, (cell?.toString() || '').length * 8) }
                    ]}
                  >
                    <Text
                      style={[
                        styles.cellText,
                        rowIndex === 0 && styles.headerText
                      ]}
                      numberOfLines={2}
                    >
                      {cell?.toString() || ''}
                    </Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        </ScrollView>
      </ScrollView>
    );
  };

  const changeSheet = (index) => {
    setCurrentSheet(index);
  };

  const renderSheetInfo = (sheet) => {
    if (!sheet) return null;
    
    return (
      <View style={styles.sheetInfo}>
        <View style={styles.infoRow}>
          <Chip icon="table" mode="outlined" style={styles.infoChip}>
            {sheet.rowCount} rows
          </Chip>
          <Chip icon="table-column" mode="outlined" style={styles.infoChip}>
            {sheet.columnCount} columns
          </Chip>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading Excel data...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      
      <View style={styles.header}>
        <Title style={styles.title}>Maize Excel Viewer</Title>
        <Paragraph style={styles.subtitle}>
          {excelData?.workbookName || 'Excel Workbook'}
        </Paragraph>
        {excelData && (
          <Chip icon="file-excel" mode="outlined" style={styles.workbookChip}>
            {excelData.totalSheets} sheets
          </Chip>
        )}
      </View>

      {sheets.length > 0 && (
        <View style={styles.sheetSelector}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {sheets.map((sheet, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => changeSheet(index)}
                style={[
                  styles.sheetButton,
                  currentSheet === index && styles.activeSheetButton
                ]}
              >
                <Text style={[
                  styles.sheetButtonText,
                  currentSheet === index && styles.activeSheetButtonText
                ]}>
                  {sheet.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {sheets.length > 0 && (
        <Card style={styles.tableCard}>
          <Card.Content>
            <View style={styles.sheetHeader}>
              <Title style={styles.sheetTitle}>
                {sheets[currentSheet]?.name}
              </Title>
              {renderSheetInfo(sheets[currentSheet])}
            </View>
            <Divider style={styles.divider} />
            {renderTable(sheets[currentSheet]?.data)}
          </Card.Content>
        </Card>
      )}

      {!sheets.length && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No Excel data loaded</Text>
          <Button
            mode="contained"
            onPress={pickExcelFile}
            style={styles.pickButton}
          >
            Pick Excel File
          </Button>
        </View>
      )}

      <FAB
        style={styles.fab}
        icon="file-excel"
        onPress={pickExcelFile}
        label="Pick Excel"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2196F3',
    padding: 20,
    paddingTop: 40,
    alignItems: 'center',
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },
  workbookChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderColor: 'white',
  },
  sheetSelector: {
    padding: 15,
    backgroundColor: 'white',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sheetButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  activeSheetButton: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  sheetButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activeSheetButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  tableCard: {
    margin: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  sheetHeader: {
    marginBottom: 15,
  },
  sheetTitle: {
    color: '#2196F3',
    marginBottom: 10,
  },
  sheetInfo: {
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 10,
  },
  infoChip: {
    backgroundColor: '#f0f0f0',
  },
  divider: {
    marginBottom: 15,
  },
  tableContainer: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  cell: {
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#e0e0e0',
    backgroundColor: 'white',
  },
  headerCell: {
    backgroundColor: '#f0f0f0',
    fontWeight: 'bold',
  },
  cellText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#333',
  },
  headerText: {
    fontWeight: 'bold',
    color: '#2196F3',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  pickButton: {
    borderRadius: 25,
    paddingHorizontal: 30,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#2196F3',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
});
