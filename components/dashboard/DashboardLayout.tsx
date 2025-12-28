'use client';

import React, { ReactNode } from 'react';

interface DashboardLayoutProps {
    children: ReactNode;
    title: string;
    description?: string;
}

export function DashboardLayout({ children, title, description }: DashboardLayoutProps) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
            <div className="container mx-auto px-4 py-8 max-w-7xl">
                <div className="mb-8 animate-fade-in">
                    <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                        {title}
                    </h1>
                    {description && (
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            {description}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {children}
                </div>
            </div>
        </div>
    );
}
