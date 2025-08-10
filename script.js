

// Main function that processes all the data and returns student results
function getLearnerData(courseInfo, assignmentGroup, learnerSubmissions) {
    try {
        // Check if the assignment group belongs to the right course
        if (assignmentGroup.course_id !== courseInfo.id) {
            throw new Error("Assignment group doesn't belong to this course!");
        }

        // Store results for each student
        let results = [];
        
        // Keep track of which students we've seen
        let studentIds = new Set();
        
        // Get all student IDs from submissions
        for (let submission of learnerSubmissions) {
            studentIds.add(submission.learner_id);
        }
        
        // Process each student
        for (let studentId of studentIds) {
            // Create result object for this student
            let studentResult = {
                id: studentId,
                avg: 0,
            };
            
            let totalPoints = 0;
            let earnedPoints = 0;
            
            // Look at each assignment in the group
            for (let assignment of assignmentGroup.assignments) {
                // Skip assignments that aren't due yet
                let dueDate = new Date(assignment.due_at);
                let now = new Date();
                if (dueDate > now) {
                    continue;
                }
                
                // Find this student's submission for this assignment
                let submission = null;
                for (let sub of learnerSubmissions) {
                    if (sub.learner_id === studentId && sub.assignment_id === assignment.id) {
                        submission = sub;
                        break;
                    }
                }
                
                // Calculate score for this assignment
                let assignmentScore = 0;
                if (submission) {
                    // Check if submission is late
                    let submittedDate = new Date(submission.submission.submitted_at);
                    let isLate = submittedDate > dueDate;
                    
                    // Calculate percentage score
                    if (assignment.points_possible > 0) {
                        assignmentScore = submission.submission.score / assignment.points_possible;
                        
                        // Apply late penalty if needed
                        if (isLate) {
                            assignmentScore = assignmentScore - 0.1; // 10% penalty
                            if (assignmentScore < 0) assignmentScore = 0; // Can't go below 0
                        }
                    } else {
                        // Handle case where points_possible is 0
                        console.warn("Assignment " + assignment.id + " has 0 points possible - skipping");
                        continue;
                    }
                }
                
                // Add to student's result object
                studentResult[assignment.id] = assignmentScore;
                
                // Add to total for weighted average
                totalPoints += assignment.points_possible;
                earnedPoints += assignmentScore * assignment.points_possible;
            }
            
            // Calculate weighted average
            if (totalPoints > 0) {
                studentResult.avg = earnedPoints / totalPoints;
            } else {
                studentResult.avg = 0;
            }
            
            results.push(studentResult);
        }
        
        return results;
        
    } catch (error) {
        console.error("Something went wrong: " + error.message);
        throw error;
    }
}

// Helper function to check if a value is a valid number
function isValidNumber(value) {
    return typeof value === 'number' && !isNaN(value) && isFinite(value);
}

// Helper function to validate date strings
function isValidDate(dateString) {
    let date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
}

// Test data - this is what we'll use to test our function
let courseInfo = {
    id: 451,
    name: "Introduction to JavaScript"
};

let assignmentGroup = {
    id: 12345,
    name: "Fundamentals of JavaScript",
    course_id: 451,
    group_weight: 25,
    assignments: [
        {
            id: 1,
            name: "Declare a Variable",
            due_at: "2023-01-25",
            points_possible: 50
        },
        {
            id: 2,
            name: "Write a Function",
            due_at: "2023-02-27",
            points_possible: 150
        },
        {
            id: 3,
            name: "Code the World",
            due_at: "3156-11-15",
            points_possible: 500
        }
    ]
};

let learnerSubmissions = [
    {
        learner_id: 125,
        assignment_id: 1,
        submission: {
            submitted_at: "2023-01-25",
            score: 47
        }
    },
    {
        learner_id: 132,
        assignment_id: 1,
        submission: {
            submitted_at: "2023-01-28",
            score: 150
        }
    },
    {
        learner_id: 125,
        assignment_id: 2,
        submission: {
            submitted_at: "2023-01-25",
            score: 150
        }
    },
    {
        learner_id: 132,
        assignment_id: 2,
        submission: {
            submitted_at: "2023-01-29",
            score: 140
        }
    },
    {
        learner_id: 132,
        assignment_id: 3,
        submission: {
            submitted_at: "2023-01-25",
            score: 400
        }
    }
];

// Test our function with the sample data
console.log("Testing the getLearnerData function...");
console.log("Course:", courseInfo.name);
console.log("Assignment Group:", assignmentGroup.name);
console.log("Number of submissions:", learnerSubmissions.length);

try {
    let results = getLearnerData(courseInfo, assignmentGroup, learnerSubmissions);
    console.log("Results:", results);
    
    // Show each student's results in a nice format
    for (let result of results) {
        console.log("\nStudent ID:", result.id);
        console.log("Overall Average:", (result.avg * 100).toFixed(2) + "%");
        console.log("Individual Assignment Scores:");
        for (let assignmentId in result) {
            if (assignmentId !== 'id' && assignmentId !== 'avg') {
                console.log("  Assignment " + assignmentId + ": " + (result[assignmentId] * 100).toFixed(2) + "%");
            }
        }
    }
    
} catch (error) {
    console.error("Error occurred:", error.message);
}

// Test some edge cases
console.log("\n--- Testing Edge Cases ---");

// Test with invalid course ID
try {
    let badAssignmentGroup = {...assignmentGroup, course_id: 999};
    getLearnerData(courseInfo, badAssignmentGroup, learnerSubmissions);
} catch (error) {
    console.log("✓ Correctly caught course ID mismatch:", error.message);
}

// Test with assignment that has 0 points possible
let zeroPointsAssignment = {
    id: 999,
    name: "Zero Points Assignment",
    due_at: "2023-01-25",
    points_possible: 0
};

console.log("\nTesting assignment with 0 points possible:");
console.log("Assignment:", zeroPointsAssignment.name);
console.log("Points possible:", zeroPointsAssignment.points_possible); 