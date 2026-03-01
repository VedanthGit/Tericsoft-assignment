import React, { useEffect, useState } from "react";
import UserCard from "./components/UserCard";

const App = () => {
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const fetchUsers = async () => {
			try {
				const res = await fetch("https://jsonplaceholder.typicode.com/users");

				if (!res.ok) {
					throw new Error("Failed to fetch data");
				}
				const data = await res.json();
				setUsers(data);
			} catch (error) {
				setError(error.message);
			} finally {
				setLoading(false);
			}
		};
		fetchUsers();
	}, []);
	return (
		<div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-10">
          User Directory
        </h1>

        {loading && (
          <p className="text-center text-lg text-gray-600">
            Loading users...
          </p>
        )}

        {error && (
          <p className="text-center text-red-600 font-semibold">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {users.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
	);
};

export default App;
