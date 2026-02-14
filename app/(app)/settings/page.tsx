'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ThemeToggle from '@/components/shared/ThemeToggle';

export default function SettingsPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [bio, setBio] = useState('');
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        // Load settings from localStorage
        const savedSettings = localStorage.getItem('user_settings');
        if (savedSettings) {
            const settings = JSON.parse(savedSettings);
            setName(settings.name || '');
            setEmail(settings.email || '');
            setBio(settings.bio || '');
        }
    }, []);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();

        // Save to localStorage
        const settings = { name, email, bio };
        localStorage.setItem('user_settings', JSON.stringify(settings));

        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
                <p className="text-gray-600 mt-1">Manage your account preferences</p>
            </div>

            <div className="max-w-2xl space-y-6">
                {/* Profile Settings */}
                <Card className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Profile Information</h2>

                    <form onSubmit={handleSave} className="space-y-6">
                        <Input
                            label="Full Name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="John Doe"
                        />

                        <Input
                            label="Email Address"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="john@example.com"
                        />

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Bio
                            </label>
                            <textarea
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                placeholder="Tell us about yourself..."
                                rows={4}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>

                        <div className="flex items-center gap-4">
                            <Button type="submit" variant="primary">
                                Save Changes
                            </Button>
                            {saved && (
                                <span className="text-green-600 font-medium">✓ Saved successfully!</span>
                            )}
                        </div>
                    </form>
                </Card>

                {/* Appearance Settings */}
                <Card className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Appearance</h2>

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-900">Theme</p>
                            <p className="text-sm text-gray-600">Toggle between light and dark mode</p>
                        </div>
                        <ThemeToggle />
                    </div>
                </Card>

                {/* Danger Zone */}
                <Card className="p-6 border-red-200">
                    <h2 className="text-xl font-semibold text-red-600 mb-4">Danger Zone</h2>
                    <p className="text-gray-600 mb-4">Permanently delete your account and all data</p>
                    <Button variant="outline" className="border-red-300 text-red-600 hover:bg-red-50">
                        Delete Account
                    </Button>
                </Card>
            </div>
        </div>
    );
}
