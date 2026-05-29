import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

interface SelectionState {
  selectedIds: string[];
  estimatedDownloadSize: number;
}

type Action =
  | { type: 'TOGGLE_SELECTION'; payload: string }
  | { type: 'SELECT_ALL'; payload: string[] }
  | { type: 'CLEAR_SELECTION' }
  | { type: 'ESTIMATED_DOWNLOAD_SIZE'; payload: number};

interface SelectionContextType {
  selectedIds: string[];
  estimatedDownloadSize: number;
  toggleSelection: (id: string) => void;
  selectAll: (ids: string[]) => void;
  clearSelection: () => void;
  updateDownloadSize: (size: number) => void;
  isSelected: (id: string) => boolean;
  selectedCount: number;
}

const initialState: SelectionState = {
  selectedIds: [],
  estimatedDownloadSize: 0,
};

const SelectionContext = createContext<
  SelectionContextType | undefined
>(undefined);

const selectionReducer = (
  state: SelectionState,
  action: Action
): SelectionState => {
  switch (action.type) {
    case 'TOGGLE_SELECTION': {
      const exists = state.selectedIds.includes(action.payload);

      if (exists) {
        return {
          ...state,
          selectedIds: state.selectedIds.filter(
            (id) => id !== action.payload
          ),
        };
      }

      return {
        ...state,
        selectedIds: [...state.selectedIds, action.payload],
      };
    }

    case 'ESTIMATED_DOWNLOAD_SIZE': {
      return {
        ...state,
        estimatedDownloadSize: action.payload
      }
    }

    case 'SELECT_ALL':
      return {
        ...state,
        selectedIds: action.payload,
      };

    case 'CLEAR_SELECTION':
      return {
        ...state,
        selectedIds: [],
      };

    default:
      return state;
  }
};

interface SelectionProviderProps {
  children: ReactNode;
}

export const SelectionProvider = ({
  children,
}: SelectionProviderProps) => {
  const [state, dispatch] = useReducer(
    selectionReducer,
    initialState
  );

  const toggleSelection = (id: string) => {
    dispatch({
      type: 'TOGGLE_SELECTION',
      payload: id,
    });
  };

  const updateDownloadSize = (size: number) => {
    dispatch({
      type: 'ESTIMATED_DOWNLOAD_SIZE',
      payload: size,
    });
  };

  const selectAll = (ids: string[]) => {
    dispatch({
      type: 'SELECT_ALL',
      payload: ids,
    });
  };

  const clearSelection = () => {
    dispatch({
      type: 'CLEAR_SELECTION',
    });
  };

  const isSelected = (id: string) => {
    return state.selectedIds.includes(id);
  };

  const value = useMemo(
    () => ({
      selectedIds: state.selectedIds,
      estimatedDownloadSize: state.estimatedDownloadSize,
      updateDownloadSize,
      toggleSelection,
      selectAll,
      clearSelection,

      isSelected,
      selectedCount: state.selectedIds.length,
    }),
    [state.selectedIds, state.estimatedDownloadSize]
  );

  return (
    <SelectionContext.Provider value={value}>
      {children}
    </SelectionContext.Provider>
  );
};

export const useSelection = () => {
  const context = useContext(SelectionContext);

  if (!context) {
    throw new Error(
      'useSelection must be used within a SelectionProvider'
    );
  }

  return context;
};
