import React, { act } from "react";
import { createRoot } from "react-dom/client";
import ShareBar from "./ShareBar";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

jest.mock("sonner", () => ({
    toast: { success: jest.fn(), error: jest.fn() },
}));

test("Copy Link uses the canonical website URL for a blog post", async () => {
    const path = "/blog/beyond-crm-intelligent-customer-operations-sme-growth";
    const clipboardWrite = jest.fn().mockResolvedValue(undefined);
    const originalClipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");
    Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: clipboardWrite },
    });
    window.history.replaceState({}, "", path);

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    try {
        await act(async () => root.render(<ShareBar />));
        await act(async () => {
            container.querySelector('[data-testid="share-bar-copy"]').click();
        });

        expect(clipboardWrite).toHaveBeenCalledWith(
            `https://www.mirconsulting.publicvm.com${path}`,
        );
    } finally {
        await act(async () => root.unmount());
        container.remove();
        if (originalClipboard) {
            Object.defineProperty(navigator, "clipboard", originalClipboard);
        } else {
            delete navigator.clipboard;
        }
    }
});
