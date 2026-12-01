
//Task 1
const loadTasks = async () => {
	try {
		const response = await fetch('./data/tasks.json');
		
		if (!response.ok) {
			throw new Error('Failed to fetch tasks: ' + response.status);
		}
		
		const data = await response.json();
		return data;
		
	} catch (error) {
		console.error(error);
		return [];
	}
}


//Task 2
const addTask = async (title) => {
	try {
		const response = await fetch('./data/tasks/', {
			method: 'POST',
			headers: {
				"Content-Type": "application/json",
				"Accept": "application/json"
			},
			body: JSON.stringify(title)
		});
		
		if (!response.ok) {
			throw new Error('Failed to POST task: ' + response.status);
		}
		
		return await response.json();
		
	} catch (error) {
		console.error(error);
		return [];
	}
}

//Task 3
const toggleTask = async (id, done) => {
	try {
		const response = await fetch( `/api/tasks/${id}`, {
			method: 'PATCH',
			headers: {
				"Content-Type": "application/json",
				"Accept": "application/json"
			},
			body: JSON.stringify({ completed: done })
		});
		
		if (!response.ok) {
			throw new Error('Failed to POST task: ' + response.status);
		}
		
		return await response.json();
		
	} catch (error) {
		console.error(error);
	}
}

//Task 4
const parseBackup = (raw) => {
	try {
		const backup = JSON.parse(raw);
		
		if (!Array.isArray(backup)) {
			throw new Error('Failed to parse backup, is not array for unknown reasons');
		}
		
		return backup;
	} catch (error) {
		console.error(error.message);
		return [];
	}
}










