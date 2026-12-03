import { Modal } from "./Modal.jsx";
import { Button } from "./Button.jsx";
import { AlertCircleIcon } from "lucide-react";

export function ConfirmDialog({
    isOpen,
    onClose,
    onConfirm,
    title = "Are you sure?",
    message = "This action cannot be undone.",
    confirmText = "Delete",
    confirmVariant = "danger",
    isLoading = false,
}) {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title}>
            <div className="flex items-center gap-4 mb-6">
                <AlertCircleIcon className="size-8 text-red-400 bg-red-500/10 p-1.5 rounded-full shrink-0" />
                <div>
                    <p className="text-sm text-zinc-400 leading-relaxed">{message}</p>
                </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <Button variant="ghost" onClick={onClose} disabled={isLoading}>
                    Cancel
                </Button>
                <Button variant={confirmVariant} onClick={onConfirm} isLoading={isLoading}>
                    {confirmText}
                </Button>
            </div>
        </Modal>
    );
}
