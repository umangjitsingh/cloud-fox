// hooks/useDrive.js
import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
    fetchDriveContent,
    uploadFile,
    createFolder,
    deleteItem,
    moveItem,
    setCurrentFolder,
    setBreadcrumbs,
    setSearchQuery,
    setSortBy,
    setStorageUsed,
    setIsUploading,
    updateUploadProgress,
} from "../redux/fileSlice.js";
import { formatBytes, sortItems } from "../assets/assets.jsx";



export function useDrive() {
    const {
        isUploading,
        isLoading,
        uploadProgress,
        currentFolderId,
        breadcrumbs,
        folders,
        files,
        isDriveLoading,
        searchQuery,
        sortBy,
        storage_limit,
        storage_used,
    } = useSelector((state) => state.file);
    const dispatch = useDispatch();

    // ─────────────────────────────────────────────
    // Reusable action runner: toast + optional callback
    // ─────────────────────────────────────────────
    const runAction = async (actionPromise, successText, fallbackErrorText, onSuccess) => {
        try {
            const result = await actionPromise; // with .unwrap(), this IS the payload
            if (successText) toast.success(successText);
            if (onSuccess) await onSuccess(result);
            return true;
        } catch (error) {
            // .unwrap() throws the rejectWithValue text (a string).
            // A plain axios call throws an error object. Handle both.
            const message =
                typeof error === "string"
                    ? error
                    : error?.response?.data?.error || fallbackErrorText;
            toast.error(message || fallbackErrorText);
            return false;
        }
    };

    // ─────────────────────────────────────────────
    // Load a folder's contents
    // ─────────────────────────────────────────────
    const loadFolder = (folderId = currentFolderId) => {
        return dispatch(fetchDriveContent(folderId));
    };

    // ─────────────────────────────────────────────
    // Navigation
    // ─────────────────────────────────────────────
    const openFolder = (folder) => {
        dispatch(setCurrentFolder(folder.id));
        dispatch(setBreadcrumbs([...breadcrumbs, { id: folder.id, name: folder.name }]));
        dispatch(fetchDriveContent(folder.id));
    };

    const goToBreadcrumb = (index) => {
        const clickedCrumb = breadcrumbs[index];
        dispatch(setBreadcrumbs(breadcrumbs.slice(0, index + 1))); // drop everything after it
        dispatch(setCurrentFolder(clickedCrumb.id));
        dispatch(fetchDriveContent(clickedCrumb.id));
    };

    // ─────────────────────────────────────────────
    // File upload with simulated progress
    // ─────────────────────────────────────────────
    const uploadFiles = async (fileList, folderId = currentFolderId) => {
        const filesToUpload = Array.from(fileList || []);
        if (!filesToUpload.length) return false;

        const totalSize = filesToUpload.reduce((sum, file) => sum + (file.size || 0), 0);

        // Stop early if there isn't enough space
        if (storage_used + totalSize > storage_limit) {
            toast.error(`Not enough space. You have ${formatBytes(storage_limit - storage_used)} left.`);
            return false;
        }

        dispatch(setIsUploading(true));
        dispatch(updateUploadProgress(0));

        // Fake progress: creep toward 92% while the real upload runs
        let fakeProgress = 0;
        const step = 92 / Math.max(12, totalSize / 409715.2);
        const timer = setInterval(() => {
            fakeProgress = Math.min(92, fakeProgress + step);
            dispatch(updateUploadProgress(Math.round(fakeProgress)));
        }, 100);

        try {
            // Upload all files at once; allSettled waits for every one, even if some fail
            const results = await Promise.allSettled(
                filesToUpload.map((file) => dispatch(uploadFile({ file, folderId })).unwrap())
            );

            clearInterval(timer);
            dispatch(updateUploadProgress(100));

            const failedUploads = [];
            let uploadedBytes = 0;

            results.forEach((result, index) => {
                if (result.status === "fulfilled") {
                    uploadedBytes += filesToUpload[index].size || 0;
                } else {
                    failedUploads.push({ name: filesToUpload[index].name, reason: result.reason });
                }
            });

            const uploadedCount = filesToUpload.length - failedUploads.length;

            if (uploadedCount > 0) {
                toast.success(`${uploadedCount} file${uploadedCount > 1 ? "s" : ""} uploaded`);
                dispatch(setStorageUsed(storage_used + uploadedBytes));
                await dispatch(fetchDriveContent(folderId)); // show the new files
            }

            if (failedUploads.length > 0) {
                const first = failedUploads[0];
                toast.error(
                    failedUploads.length === 1
                        ? `${first.name}: ${first.reason}`
                        : `${failedUploads.length} files failed to upload`
                );
            }

            return failedUploads.length === 0;
        } finally {
            clearInterval(timer); // always stop the timer, even if something crashed
            // Leave the bar at 100% briefly so the user sees it finish
            setTimeout(() => {
                dispatch(setIsUploading(false));
                dispatch(updateUploadProgress(0));
            }, 600);
        }
    };

    // ─────────────────────────────────────────────
    // Folder, delete, move
    // ─────────────────────────────────────────────
    const createNewFolder = (folderName) => {
        const name = folderName?.trim();
        if (!name) {
            toast.error("Folder name can't be empty");
            return Promise.resolve(false);
        }
        return runAction(
            dispatch(createFolder({ name, parentId: currentFolderId })).unwrap(),
            `Folder "${name}" created`,
            "Failed to create folder"
        );
    };

    const removeItem = (item, type) => {
        return runAction(
            dispatch(deleteItem({ itemId: item.id, type })).unwrap(),
            `${type === "folder" ? "Folder" : "File"} deleted`,
            "Failed to delete item",
            () => {
                // Give the space back when a file is deleted
                if (type === "file") {
                    dispatch(setStorageUsed(Math.max(0, storage_used - (item.size || 0))));
                }
            }
        );
    };

    const moveItemTo = (item, type, newFolderId) => {
        return runAction(
            dispatch(moveItem({ itemId: item.id, type, newFolderId })).unwrap(),
            `Moved "${item.name}"`,
            "Failed to move item",
            () => dispatch(fetchDriveContent(currentFolderId)) // it left this folder, so refresh
        );
    };

    // ─────────────────────────────────────────────
    // Search and sort
    // ─────────────────────────────────────────────
    const changeSearch = (text) => dispatch(setSearchQuery(text));
    const changeSort = (value) => dispatch(setSortBy(value));

    const visibleFolders = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        const matched = query
            ? folders.filter((folder) => folder.name.toLowerCase().includes(query))
            : folders;
        return sortItems(matched, sortBy);
    }, [folders, searchQuery, sortBy]);

    const visibleFiles = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        const matched = query
            ? files.filter((file) => file.name.toLowerCase().includes(query))
            : files;
        return sortItems(matched, sortBy);
    }, [files, searchQuery, sortBy]);

    // ─────────────────────────────────────────────
    // Storage info
    // ─────────────────────────────────────────────
    const storagePercent = storage_limit
        ? Math.min(100, Math.round((storage_used / storage_limit) * 100))
        : 0;

    return {
        // state
        isUploading,
        isLoading,
        isDriveLoading,
        uploadProgress,
        currentFolderId,
        breadcrumbs,
        searchQuery,
        sortBy,
        visibleFolders,
        visibleFiles,
        storage_used,
        storage_limit,
        storagePercent,

        // actions
        loadFolder,
        openFolder,
        goToBreadcrumb,
        uploadFiles,
        createNewFolder,
        removeItem,
        moveItemTo,
        changeSearch,
        changeSort,
    };
}
