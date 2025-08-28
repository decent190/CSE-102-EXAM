
              // Question2 A

// Function to validate password strength
function isStrongPassword(password) {
	const hasUppercase = /[A-Z]/.test(password);
	const hasLowercase = /[a-z]/.test(password);
	const hasNumber = /[0-9]/.test(password);
	const isLongEnough = password.length >= 8;
	return hasUppercase && hasLowercase && hasNumber && isLongEnough;
}




                    // Question2 B
// Function to categorize temperature
function categorizeTemperature(temp) {
	if (temp < 19) {
		return 'Cold';
	} else if (temp >= 20 && temp <= 28) {
		return 'Warm';
	} else if (temp > 28) {
		return 'Hot';
	} else {
		return 'Uncategorized'; // For temperatures between 19 and 20
	}
}

