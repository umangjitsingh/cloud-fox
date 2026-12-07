// pages/Drive.jsx
import { useEffect, useRef, useState } from "react";
import { useDrive } from "../hooks/useDrive";
import {
    ChevronRightIcon,
    FolderIcon,
    FolderPlusIcon, HardDriveIcon,
    HardDriveUploadIcon,
    SearchXIcon,
    Trash2Icon,
} from "lucide-react";
import { getFileIcon, formatBytes } from "../assets/assets.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Modal } from "../components/ui/Modal.jsx";
import { Input } from "../components/ui/Input.jsx";
import { ConfirmDialog } from "../components/ui/ConfirmDialog.jsx";
import { EmptyState } from "../components/ui/EmptyState.jsx";
import { Spinner } from "../components/ui/Spinner.jsx";
import { ProgressBar } from "../components/ui/ProgressBar.jsx";
import {useSelector} from "react-redux";
import {Link} from "react-router-dom";

const Drive = () => {
    const {
        loadFolder, openFolder, goToBreadcrumb, uploadFiles,
        createNewFolder, removeItem, visibleFolders, visibleFiles,
    } = useDrive();
    const { isUploading, uploadProgress, isDriveLoading, breadcrumbs,
        searchQuery}=useSelector((state)=>state.file);


    const fileInputRef = useRef(null);
    const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
    const [folderName, setFolderName] = useState("");
    const [isCreatingFolder, setIsCreatingFolder] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null); // { item, type }
    const [isDeleting, setIsDeleting] = useState(false);
    const [isDragOver, setIsDragOver] = useState(false);

    useEffect(() => {
        loadFolder(); // load "My Drive" once when the page opens
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleFileInput = async (e) => {
        await uploadFiles(e.target.files);
        e.target.value = ""; // lets the user pick the same file again
    };

    const handleDrop = async (e) => {
        e.preventDefault();
        setIsDragOver(false);
        if (e.dataTransfer.files?.length) {
            await uploadFiles(e.dataTransfer.files);
        }
    };

    const handleCreateFolder = async (e) => {
        e.preventDefault();
        setIsCreatingFolder(true);
        const ok = await createNewFolder(folderName);
        setIsCreatingFolder(false);
        if (ok) {
            setIsFolderModalOpen(false);
            setFolderName("");
        }
    };

    const handleDelete = async () => {
        if (!itemToDelete) return;
        setIsDeleting(true);
        await removeItem(itemToDelete.item, itemToDelete.type);
        setIsDeleting(false);
        setItemToDelete(null);
    };

    const isEmpty = visibleFolders.length === 0 && visibleFiles.length === 0;
    const isSearching = searchQuery.trim().length > 0;

    return (
        <div
            className="min-h-full p-4 md:p-8  ml-12"
            onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
        >
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-1 text-sm text-zinc-400 mb-6 overflow-x-auto ">
                {breadcrumbs.map((crumb, index) => {
                    const isLast = index === breadcrumbs.length - 1;
                    const path =crumb.id ? `/drive/${crumb.id}`: "/";
                    return (
                        <div key={crumb.id ?? "root"} className="flex items-center gap-1 shrink-0">
                            {index > 0 && <ChevronRightIcon className="size-3.5 text-zinc-600" />}

                            <Link to={path} onClick={() => goToBreadcrumb(index)}  className={`flex items-center gap-1.5 border border-zinc-700/60 bg-zinc-600/20 px-2 py-1 rounded-lg transition ${
                                isLast
                                    ? "text-zinc-100 font-semibold cursor-default"
                                    : "hover:bg-white/5 hover:text-zinc-200"
                            }`} >
                                {index === 0 && <HardDriveIcon className="size-3.5 text-pink-600"/>}
                                <span>{crumb.name}</span>
                            </Link>

                        </div>
                    );
                })}
            </nav>

            {/* Upload progress */}
            {isUploading && (
                <div className="mb-6 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-300 mb-2">
                        <span className="flex items-center gap-2">
                            <Spinner size="sm" />
                            Uploading files...
                        </span>
                        <span className="font-semibold text-violet-300">{uploadProgress}%</span>
                    </div>
                    <ProgressBar progress={uploadProgress} color="bg-violet-500" />
                </div>
            )}

             {/*Toolbar*/}
            <div className="flex items-center justify-between gap-3 mb-6">
                <p className="text-sm text-zinc-500">
                    {visibleFolders.length + visibleFiles.length}  {visibleFolders.length + visibleFiles.length === 1 ? "item" : "items"}
                </p>
                <div className="flex items-center gap-2">
                    <Button
                        variant="secondary"
                        size="sm"
                        icon={FolderPlusIcon}
                        onClick={() => setIsFolderModalOpen(true)}
                    >
                        New Folder
                    </Button>
                    <Button
                        size="sm"
                        icon={HardDriveUploadIcon}
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploading}
                    >
                        Upload
                    </Button>
                    <input
                        type="file"
                        ref={fileInputRef}
                        multiple
                        className="hidden"
                        onChange={handleFileInput}
                    />
                </div>
            </div>

            {/* Contents */}
            {isDriveLoading ? (
                <div className="flex items-center justify-center py-24">
                    <Spinner size="lg" />
                </div>
            ) : isEmpty ? (
                <EmptyState
                    icon={isSearching ? SearchXIcon : FolderIcon}
                    title={isSearching ? "No results found" : "This folder is empty"}
                    description={
                        isSearching
                            ? `Nothing matches "${searchQuery}". Try a different search.`
                            : "Upload files or create a folder to get started."
                    }
                    action={
                        !isSearching && (
                            <div className="flex items-center gap-3">
                                <Button size="sm" icon={HardDriveUploadIcon} onClick={() => fileInputRef.current?.click()}>
                                    Upload files
                                </Button>
                                <Button variant="secondary" size="sm" icon={FolderPlusIcon} onClick={() => setIsFolderModalOpen(true)}>
                                    New folder
                                </Button>
                            </div>
                        )
                    }
                />
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                    {visibleFolders.map((folder) => (
                        <div
                            key={folder.id}
                            onDoubleClick={() => openFolder(folder)}
                            className="group relative flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/4 p-5 text-center transition hover:border-violet-500/40 hover:bg-white/[0.06] cursor-pointer"
                            title="Double-click to open"
                        >
                            <FolderIcon className="size-12 text-amber-400/90" strokeWidth={1.5} />
                            <p className="w-full truncate text-sm font-medium text-zinc-200">{folder.name}</p>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setItemToDelete({ item: folder, type: "folder" });
                                }}
                                className="absolute top-2 right-2 p-1.5 rounded-lg text-zinc-500 opacity-0 group-hover:opacity-100 hover:text-red-400 hover:bg-red-500/10 transition"
                                title="Delete folder"
                            >
                                <Trash2Icon className="size-4" />
                            </button>
                        </div>
                    ))}

                    {visibleFiles.map((file) => (
                        <div
                            key={file.id}
                            className="group relative flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center transition hover:border-violet-500/40 hover:bg-white/[0.06]"
                        >
                            <div className="flex size-12 items-center justify-center rounded-xl bg-white/5 border border-white/10">
                                {getFileIcon(file.mime_type, "size-6")}
                            </div>
                            <div className="w-full">
                                <p className="w-full truncate text-sm font-medium text-zinc-200" title={file.name}>
                                    {file.name}
                                </p>
                                <p className="text-xs text-zinc-500 mt-0.5">{formatBytes(file.size)}</p>
                            </div>
                            <button
                                onClick={() => setItemToDelete({ item: file, type: "file" })}
                                className="absolute top-2 right-2 p-1.5 rounded-lg text-zinc-500 opacity-0 group-hover:opacity-100 hover:text-red-400 hover:bg-red-500/10 transition"
                                title="Delete file"
                            >
                                <Trash2Icon className="size-4" />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Drag-over overlay */}
            {isDragOver && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm pointer-events-none">
                    <div className="rounded-3xl border-2 border-dashed border-violet-500/60 bg-violet-500/10 px-12 py-10 text-center">
                         <HardDriveUploadIcon className="size-10 text-violet-300 mx-auto mb-3" />
                        <p className="text-lg font-semibold text-zinc-100">Drop files to upload</p>
                        <p className="text-sm text-zinc-400 mt-1">They'll be added to this folder</p>
                    </div>
                </div>
            )}

            {/* New folder modal */}
            <Modal isOpen={isFolderModalOpen} onClose={() => setIsFolderModalOpen(false)} title="New Folder">
                <form onSubmit={handleCreateFolder} className="space-y-4">
                    <Input
                        label="Folder name"
                        placeholder="e.g. Project Assets"
                        value={folderName}
                        onChange={(e) => setFolderName(e.target.value)}
                        required
                        autoFocus
                    />
                    <div className="flex items-center justify-end gap-3 pt-2">
                        <Button variant="ghost" onClick={() => setIsFolderModalOpen(false)} disabled={isCreatingFolder}>
                            Cancel
                        </Button>
                        <Button type="submit" isLoading={isCreatingFolder} disabled={!folderName.trim()}>
                            Create
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Delete confirmation */}
            <ConfirmDialog
                isOpen={!!itemToDelete}
                onClose={() => setItemToDelete(null)}
                onConfirm={handleDelete}
                isLoading={isDeleting}
                title={`Delete ${itemToDelete?.type === "folder" ? "folder" : "file"}?`}
                message={`"${itemToDelete?.item?.name}" will be permanently deleted.`}
                confirmText="Delete"
            />
        </div>
    );
};

export default Drive;