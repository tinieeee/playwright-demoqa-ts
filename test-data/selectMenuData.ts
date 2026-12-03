export interface SelectMenuSelections {
  groupedOption: string;
  selectOneOption: string;
  oldStyleColorLabel: string;
  oldStyleColorValue: string;
  multiSelectColors: string[];
  standardMultiCars: string[];
}

// Test data covering all five dropdown types on DemoQA Select Menu
export const selectMenuTestData: SelectMenuSelections = {
  groupedOption: 'Group 2, option 1',
  selectOneOption: 'Prof.',
  oldStyleColorLabel: 'Indigo',
  oldStyleColorValue: '8',
  multiSelectColors: ['Green', 'Blue', 'Black'],
  standardMultiCars: ['volvo', 'audi'],
};
