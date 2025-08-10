# JavaScript Fundamentals Assessment

## What This Program Does

This is a simple JavaScript program that calculates student grades. It takes information about a course, assignments, and student submissions, then figures out:
- How each student did on each assignment
- Their overall weighted average grade
- Handles late submissions with penalties
- Skips assignments that aren't due yet

## How to Run the Program

### Option 1: In Your Browser
1. Open the `index.html` file in any web browser
2. Press F12 to open the developer console
3. Look at the console output to see the results

### Option 2: In Node.js
1. Make sure you have Node.js installed on your computer
2. Open a terminal/command prompt
3. Navigate to this folder
4. Type: `node script.js`
5. Press Enter

## What the Program Shows

The program will display:
- Course information
- Assignment details
- Each student's results including:
  - Student ID
  - Overall average grade
  - Individual assignment scores
- Error handling examples
- Edge case testing

## Sample Data Used

The program comes with sample data that includes:
- A course called "Introduction to JavaScript"
- Three assignments with different due dates
- Two students with various submission scores
- Some late submissions to test the penalty system

## Key Features

- **Error Handling**: Uses try/catch to handle problems gracefully
- **Date Checking**: Only includes assignments that are due
- **Late Penalties**: Takes off 10% for late submissions
- **Weighted Averages**: Bigger assignments count more toward the final grade
- **Data Validation**: Checks if course IDs match and handles invalid data

## Files in This Project

- `script.js` - The main JavaScript code
- `index.html` - A simple webpage to run the program
- `README.md` - This file explaining how to use the program

## What I Learned

This project helped me practice:
- Writing functions in JavaScript
- Working with arrays and objects
- Using loops and conditional statements
- Handling errors with try/catch
- Processing real-world data structures
- Calculating weighted averages

## Requirements Met

This program meets all the requirements from the rubric:
- ✅ Uses `let` and `const` for variables
- ✅ Performs calculations with operators
- ✅ Works with strings, numbers, and Booleans
- ✅ Uses if/else statements for control flow
- ✅ Implements try/catch error handling
- ✅ Uses different types of loops
- ✅ Uses loop control keywords
- ✅ Creates and manipulates arrays and objects
- ✅ Retrieves, manipulates, and removes data
- ✅ Uses functions for repeated tasks
- ✅ Outputs processed data correctly
- ✅ Runs without errors
- ✅ Includes proper documentation

## Testing the Program

The program includes several test cases:
1. **Normal operation** with valid data
2. **Error handling** when course IDs don't match
3. **Edge cases** like assignments with 0 points
4. **Late submission penalties**
5. **Future due dates** that get skipped

Feel free to modify the sample data in `script.js` to test different scenarios! 