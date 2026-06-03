import * as XLSX from 'xlsx';
import fs from 'fs';
import path from 'path';
import { readLoginTestData, LoginTestData } from './testDataReader';
import { CONFIG } from '../../config/constants';

export interface ExcelTestData {
  'Test ID': string;
  'Test Name': string;
  'Username': string;
  'Password': string;
  'Test Type': string;
  'Expected Result': string;
  'Expected Error Message': string;
  'Should Navigate': string;
  'Validation Type': string;
}

export function createExcelFromTestData(): void {
  try {
    console.log('📊 Converting test data to Excel...');
    
    const testData = readLoginTestData();
    
    // Convert to Excel format
    const excelData: ExcelTestData[] = testData.map((test: LoginTestData & any) => ({
      'Test ID': test.testId,
      'Test Name': test.testName,
      'Username': test.username,
      'Password': test.password,
      'Test Type': test.testType,
      'Expected Result': test.expectedResult,
      'Expected Error Message': test.expectedErrorMessage || '',
      'Should Navigate': (test.shouldNavigate || false) ? 'Yes' : 'No',
      'Validation Type': test.validationType || '',
    }));

    // Create workbook and worksheet
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Test Data');

    // Set column widths
    const columnWidths = [
      { wch: 12 },  // Test ID
      { wch: 40 },  // Test Name
      { wch: 20 },  // Username
      { wch: 20 },  // Password
      { wch: 12 },  // Test Type
      { wch: 35 },  // Expected Result
      { wch: 25 },  // Expected Error Message
      { wch: 15 },  // Should Navigate
      { wch: 20 },  // Validation Type
    ];
    worksheet['!cols'] = columnWidths;

    // Create data directory if it doesn't exist
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Save the workbook using config path
    const filePath = path.join(process.cwd(), CONFIG.DATA.EXCEL_TEST_DATA_FILE);
    XLSX.writeFile(workbook, filePath);

    console.log(`✓ Excel file created: ${filePath}`);
    console.log(`✓ Total test cases: ${excelData.length}`);
    
  } catch (error) {
    console.error('Error creating Excel file:', error);
    throw error;
  }
}

export function readExcelTestData(filePath?: string): ExcelTestData[] {
  try {
    const file = filePath || path.join(process.cwd(), CONFIG.DATA.EXCEL_TEST_DATA_FILE);
    
    if (!fs.existsSync(file)) {
      console.warn(`Excel file not found at ${file}`);
      return [];
    }

    const workbook = XLSX.readFile(file);
    const worksheet = workbook.Sheets['Test Data'];
    
    if (!worksheet) {
      console.warn('Test Data sheet not found in Excel file');
      return [];
    }

    const data: ExcelTestData[] = XLSX.utils.sheet_to_json(worksheet);

    console.log(`✓ Read ${data.length} test cases from Excel file`);
    return data;

  } catch (error) {
    console.error('Error reading Excel file:', error);
    return [];
  }
}
