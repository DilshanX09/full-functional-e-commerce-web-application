import React from 'react';

const users = [
    {
        id: 'USR001',
        fullName: 'John Doe',
        email: 'john.doe@example.com',
        status: 'active',
        createdAt: '2023-10-27',
    },
    {
        id: 'USR002',
        fullName: 'Jane Smith',
        email: 'jane.smith@example.com',
        status: 'inactive',
        createdAt: '2023-10-26',
    },
    {
        id: 'USR003',
        fullName: 'Sam Wilson',
        email: 'sam.wilson@example.com',
        status: 'active',
        createdAt: '2023-10-25',
    },
    {
        id: 'USR004',
        fullName: 'Alice Johnson',
        email: 'alice.johnson@example.com',
        status: 'active',
        createdAt: '2023-10-24',
    },
    {
        id: 'USR005',
        fullName: 'Robert Brown',
        email: 'robert.brown@example.com',
        status: 'inactive',
        createdAt: '2023-10-23',
    },
    {
        id: 'USR005',
        fullName: 'Robert Brown',
        email: 'robert.brown@example.com',
        status: 'inactive',
        createdAt: '2023-10-23',
    },
    {
        id: 'USR005',
        fullName: 'Robert Brown',
        email: 'robert.brown@example.com',
        status: 'inactive',
        createdAt: '2023-10-23',
    },
    {
        id: 'USR005',
        fullName: 'Robert Brown',
        email: 'robert.brown@example.com',
        status: 'inactive',
        createdAt: '2023-10-23',
    },
    {
        id: 'USR005',
        fullName: 'Robert Brown',
        email: 'robert.brown@example.com',
        status: 'inactive',
        createdAt: '2023-10-23',
    },
    {
        id: 'USR005',
        fullName: 'Robert Brown',
        email: 'robert.brown@example.com',
        status: 'inactive',
        createdAt: '2023-10-23',
    },
    {
        id: 'USR005',
        fullName: 'Robert Brown',
        email: 'robert.brown@example.com',
        status: 'inactive',
        createdAt: '2023-10-23',
    },
    {
        id: 'USR005',
        fullName: 'Robert Brown',
        email: 'robert.brown@example.com',
        status: 'inactive',
        createdAt: '2023-10-23',
    },
];

const UserTable: React.FC = () => {
    return (
        <div className='mt-2'>
            <table className="min-w-full bg-white">
                <thead>
                    <tr>
                        <th className="px-6 py-3 text-left text-sm font-inter-regular text-gray-600 uppercase tracking-wider"># ID</th>
                        <th className="px-6 py-3 text-left text-sm font-inter-regular text-gray-600 uppercase tracking-wider"># Full Name</th>
                        <th className="px-6 py-3 text-left text-sm font-inter-regular text-gray-600 uppercase tracking-wider"># Email</th>
                        <th className="px-6 py-3 text-left text-sm font-inter-regular text-gray-600 uppercase tracking-wider"># Status</th>
                        <th className="px-6 py-3 text-left text-sm font-inter-regular text-gray-600 uppercase tracking-wider"># Created At</th>
                        <th className="px-6 py-3 text-left text-sm font-inter-regular text-gray-600 uppercase tracking-wider"># Actions</th>
                    </tr>
                </thead>
                <tbody className='h-20'>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td className="px-6 py-4 whitespace-nowrap border-b border-gray-200 font-inter-regular ">{user.id}</td>
                            <td className="px-6 py-4 whitespace-nowrap border-b border-gray-200 font-inter-regular ">{user.fullName}</td>
                            <td className="px-6 py-4 whitespace-nowrap border-b border-gray-200 font-inter-regular ">{user.email}</td>
                            <td className="px-6 py-4 whitespace-nowrap border-b border-gray-200 font-inter-regular ">
                                <span className={`px-2 py-0.5 inline-flex text-[11px] leading-5 rounded-md uppercase ${user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {user.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap border-b border-gray-200 font-inter-regular ">{user.createdAt}</td>
                            <td className="px-6 py-4 whitespace-nowrap border-b border-gray-200 text-sm font-inter-regular">
                                <button className="underline">Edit</button>
                                <button className="text-red-600 hover:text-red-900 ml-4 underline">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default UserTable;