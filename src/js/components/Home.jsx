import React, { useEffect, useState } from "react";

//include images into your bundle
import Taskform from "./Taskform";
import List from "./List";

//create your first component
const Home = () => {

	const [taskList, setTaskList] = useState([]);

	const [showList, setShowList] = useState(false);

	useEffect(() => {
		if (taskList.length > 0) return setShowList(true);
		return setShowList(false)
	}, [taskList]);

	return (
		<div className="container my-5">
			<div className="row justify-content-center">
				<div className="col-lg-8 col-md-10">
					<h1 className="text-center mb-4 fw-bold text-secundary">Task List</h1>

					<Taskform list={taskList} updateList={setTaskList} />

					{showList ? (
						<List data={taskList} updateList={setTaskList} />
					) : (
						<div className="alert alert-info text-center mt-4" role="alert">
							No tasks yet... ¡Add some!
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default Home;