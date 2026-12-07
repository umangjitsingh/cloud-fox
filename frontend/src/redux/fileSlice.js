import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../assets/api.js';

// Async thunks for file operations
export const fetchDriveContent = createAsyncThunk(
  'fileUpload/fetchDriveContent',
  async (folderId = null, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/files/folder/${folderId || 'root'}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch drive content');
    }
  }
);

export const uploadFile = createAsyncThunk(
  'fileUpload/uploadFile',
  async ({ file, folderId }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folderId', folderId || 'root');
      
      const response = await api.post('/api/files/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'File upload failed');
    }
  }
);

export const createFolder = createAsyncThunk(
  'fileUpload/createFolder',
  async ({ name, parentId }, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/files/folder', { name, parentId });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to create folder');
    }
  }
);

export const deleteItem = createAsyncThunk(
  'fileUpload/deleteItem',
  async ({ itemId, type }, { rejectWithValue }) => {
    try {
      await api.delete(`/api/files/${type}/${itemId}`);
      return itemId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to delete item');
    }
  }
);

export const moveItem = createAsyncThunk(
  'fileUpload/moveItem',
  async ({ itemId, type, newFolderId }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/api/files/${type}/${itemId}/move`, { newFolderId });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to move item');
    }
  }
);

const fileSlice = createSlice({
    name: 'fileUpload',
    initialState:{
        isUploading: false,
        isLoading: false,
        uploadProgress: 0,
        currentFolderId:null,
        breadcrumbs:[{id:null,name:"My Drive"}],
        folders:[],
        files:[],
        isDriveLoading:false,
        searchQuery:"",
        sortBy:"name_asc",
        storage_limit: 1073741824,
        storage_used: 800000000
    },
    reducers: {
        setCurrentFolder: (state, action) => {
            state.currentFolderId = action.payload;
        },
        setBreadcrumbs: (state, action) => {
            state.breadcrumbs = action.payload;
        },
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },
        setSortBy: (state, action) => {
            state.sortBy = action.payload;
        },
        updateUploadProgress: (state, action) => {
            state.uploadProgress = action.payload;
        },
        setStorageLimit: (state, action) => {
            state.storage_limit = action.payload;
        },
        setStorageUsed: (state, action) => {
            state.storage_used = action.payload;
        },
        setIsUploading:(state,action)=>{
            state.isUploading=action.payload
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch Drive Content
            .addCase(fetchDriveContent.pending, (state) => {
                state.isDriveLoading = true;
            })
            .addCase(fetchDriveContent.fulfilled, (state, action) => {
                state.isDriveLoading = false;
                const payload = action.payload || {};
                state.folders = Array.isArray(payload.folders) ? payload.folders : [];
                state.files = Array.isArray(payload.files) ? payload.files : [];
            })
            .addCase(fetchDriveContent.rejected, (state) => {
                state.isDriveLoading = false;
            })
            // Upload File
            .addCase(uploadFile.pending, (state) => {
                state.isLoading = true;
                state.uploadProgress = 0;
            })
            .addCase(uploadFile.fulfilled, (state) => {
                state.isLoading = false;
                state.uploadProgress = 100;
            })
            .addCase(uploadFile.rejected, (state) => {
                state.isLoading = false;
                state.uploadProgress = 0;
            })
            // Create Folder
            .addCase(createFolder.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(createFolder.fulfilled, (state, action) => {
                state.isLoading = false;
                if (action.payload?.id) {
                    state.folders.push(action.payload);
                }
            })
            .addCase(createFolder.rejected, (state) => {
                state.isLoading = false;
            })
            // Delete Item
            .addCase(deleteItem.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(deleteItem.fulfilled, (state, action) => {
                state.isLoading = false;
                state.folders = state.folders.filter(folder => folder.id !== action.payload);
                state.files = state.files.filter(file => file.id !== action.payload);
            })
            .addCase(deleteItem.rejected, (state) => {
                state.isLoading = false;
            })
            // Move Item
            .addCase(moveItem.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(moveItem.fulfilled, (state) => {
                state.isLoading = false;
            })
            .addCase(moveItem.rejected, (state) => {
                state.isLoading = false;
            });
    }
});

export const { setCurrentFolder, setBreadcrumbs, setSearchQuery, setSortBy, updateUploadProgress, setStorageLimit, setStorageUsed,setIsUploading } = fileSlice.actions;
export default fileSlice.reducer;