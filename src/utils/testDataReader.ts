import fs from 'fs';
import path from 'path';
import * as XLSX from 'xlsx';
import { CONFIG } from '../../config/constants';

export interface LoginTestData {
  testId: string;
  testName: string;
  username: string;
  password: string;
  expectedResult: string;
  expectedErrorMessage?: string;
  expectedUrl?: string;
  testType: 'positive' | 'negative';
  shouldNavigate?: boolean;
  validationType?: string;
}

export function readLoginTestData(useExcel: boolean = true): LoginTestData[] {
  if (useExcel) {
    return readLoginTestDataFromExcel();
  }
  
  const dataPath = path.join(process.cwd(), CONFIG.DATA.LOGIN_TEST_DATA_FILE);
  
  if (!fs.existsSync(dataPath)) {
    console.warn(`Test data file not found at ${dataPath}`);
    return [];
  }

  try {
    const fileContent = fs.readFileSync(dataPath, 'utf-8');
    const testData: LoginTestData[] = JSON.parse(fileContent);
    console.log(`Loaded ${testData.length} test cases from JSON file`);
    return testData;
  } catch (error) {
    console.error(`Error reading test data file: ${error}`);
    return [];
  }
}

export function readLoginTestDataFromExcel(): LoginTestData[] {
  try {
    const excelPath = path.join(process.cwd(), CONFIG.DATA.EXCEL_TEST_DATA_FILE);
    
    if (!fs.existsSync(excelPath)) {
      console.warn(`Excel test data file not found at ${excelPath}. Falling back to JSON.`);
      return readLoginTestData(false);
    }

    const workbook = XLSX.readFile(excelPath);
    const worksheet = workbook.Sheets['Test Data'];
    
    if (!worksheet) {
      console.warn('Test Data sheet not found in Excel file. Falling back to JSON.');
      return readLoginTestData(false);
    }

    const rawData: any[] = XLSX.utils.sheet_to_json(worksheet);
    
    // Convert Excel data to LoginTestData format
    const testData: LoginTestData[] = rawData.map((row: any) => ({
      testId: row['Test ID'] || '',
      testName: row['Test Name'] || '',
      username: row['Username'] || '',
      password: row['Password'] || '',
      expectedResult: row['Expected Result'] || '',
      expectedErrorMessage: row['Expected Error Message'] || '',
      expectedUrl: row['Expected URL'] || '',
      testType: (row['Test Type'] || 'negative').toLowerCase() as 'positive' | 'negative',
      shouldNavigate: row['Should Navigate'] === 'Yes' || row['Should Navigate'] === true,
      validationType: row['Validation Type'] || '',
    }));

    console.log(`✓ Loaded ${testData.length} test cases from Excel file`);
    return testData;
  } catch (error) {
    console.error(`Error reading Excel test data file: ${error}`);
    console.log('Falling back to JSON file...');
    return readLoginTestData(false);
  }
}

export function getTestDataByType(testType: 'positive' | 'negative'): LoginTestData[] {
  const allTestData = readLoginTestData();
  return allTestData.filter(test => test.testType === testType);
}

export function getTestDataById(testId: string): LoginTestData | undefined {
  const allTestData = readLoginTestData();
  return allTestData.find(test => test.testId === testId);
}

export function getTestDataByValidationType(validationType: string): LoginTestData[] {
  const allTestData = readLoginTestData();
  return allTestData.filter(test => test.validationType === validationType);
}
