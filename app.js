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

