    
      // Question 6
    // Function to evaluate grade based on score
function evaluateGrade(score) {
	if (score < 1.5) {
		return 'Fail';
	} else if (score >= 1.5 && score <= 2.39) {
		return 'Third Class';
	} else if (score >= 2.4 && score <= 3.49) {
		return 'Second Class Lower';
	} else if (score >= 3.5 && score <= 4.49) {
		return 'Second Class Upper';
	} else if (score >= 4.5 && score <= 5.0) {
		return 'First Class';
	} else {
		return 'Invalid Score';
	}
}

