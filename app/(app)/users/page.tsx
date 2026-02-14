'use client';

import { useUsers } from '@/hooks/useUsers';
import SearchBar from '@/components/dashboard/SearchBar';
import UserTable from '@/components/dashboard/UserTable';
import { Button } from '@/components/ui/button';

export default function UsersPage() {
    const {
        users,
        loading,
        error,
        searchQuery,
        setSearchQuery,
        sortOrder,
        toggleSort,
        currentPage,
        totalPages,
        goToPage,
    } = useUsers();

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                Error: {error}
            </div>
        );
    }

    return (
        <div>
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Users</h1>
                    <p className="text-gray-600 mt-1">Manage your user base</p>
                </div>
            </div>

            {/* Search and filters */}
            <div className="mb-6 flex items-center gap-4">
                <SearchBar
                    value={searchQuery}
                    onChange={setSearchQuery}
                    placeholder="Search by name or email..."
                />
                <Button
                    variant="outline"
                    onClick={toggleSort}
                >
                    Sort {sortOrder === 'asc' ? 'A → Z' : 'Z → A'}
                </Button>
            </div>

            {/* Users table */}
            <UserTable users={users} />

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-2">
                    <Button
                        variant="outline"
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        Previous
                    </Button>

                    <div className="flex items-center gap-2">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button
                                key={page}
                                onClick={() => goToPage(page)}
                                className={`w-10 h-10 rounded-lg font-medium transition-colors ${page === currentPage
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-white text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                {page}
                            </button>
                        ))}
                    </div>

                    <Button
                        variant="outline"
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </Button>
                </div>
            )}
        </div>
    );
}
