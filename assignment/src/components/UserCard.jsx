import React from "react";

const UserCard = ({user}) => {
	return (
		<div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
			<h2 className="text-xl font-semibold mb-2">{user.name}</h2>

			<p className="text-gray-600">
				<span className="font-medium">Email:</span> {user.email}
			</p>

			<p className="text-gray-600">
				<span className="font-medium">Phone:</span> {user.phone}
			</p>

			<p className="text-gray-600">
				<span className="font-medium">Company:</span> {user.company.name}
			</p>

			<p className="text-gray-600">
				<span className="font-medium">City:</span> {user.address.city}
			</p>
		</div>
	);
};

export default UserCard;
