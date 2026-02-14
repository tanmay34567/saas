'use client';

import { useState, useEffect } from 'react';
import { getUsers } from '@/lib/api';
import { User } from '@/types/user';
import { ITEMS_PER_PAGE } from '@/lib/constants';

export function useUsers() {
    const [allUsers, setAllUsers] = useState<User[]>([]);
    const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Filters and pagination
    const [searchQuery, setSearchQuery] = useState('');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
    const [currentPage, setCurrentPage] = useState(1);

    // Fetch users on mount
    useEffect(() => {
        fetchUsers();
    }, []);

    // Apply filters whenever dependencies change
    useEffect(() => {
        applyFilters();
    }, [allUsers, searchQuery, sortOrder]);

    const fetchUsers = async () => {
        try {
            const data = await getUsers();
            setAllUsers(data);
            setFilteredUsers(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const applyFilters = () => {
        let result = [...allUsers];

        // Search filter
        if (searchQuery) {
            result = result.filter(
                user =>
                    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    user.email.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Sort
        result.sort((a, b) => {
            const comparison = a.name.localeCompare(b.name);
            return sortOrder === 'asc' ? comparison : -comparison;
        });

        setFilteredUsers(result);
        setCurrentPage(1); // Reset to first page when filters change
    };

    const toggleSort = () => {
        setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    };

    // Pagination
    const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
    const paginatedUsers = filteredUsers.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const goToPage = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    return {
        users: paginatedUsers,
        loading,
        error,
        searchQuery,
        setSearchQuery,
        sortOrder,
        toggleSort,
        currentPage,
        totalPages,
        goToPage,
    };
}
