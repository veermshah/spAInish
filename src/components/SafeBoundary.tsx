"use client";

import { Component, type ReactNode } from "react";

/** Renders nothing in place of a decorative child that throws, so the rest of the page stays up. */
export class SafeBoundary extends Component<
    { children: ReactNode },
    { failed: boolean }
> {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    render() {
        return this.state.failed ? null : this.props.children;
    }
}
