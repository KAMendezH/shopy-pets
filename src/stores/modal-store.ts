import { create } from "zustand";

type useModalStoreTypes = {
    modalState: boolean,
    openModal: () => void,
    closeModal: () => void
}

const useModalStore = create<useModalStoreTypes>(set => ({
    modalState: false,
    openModal: () => set({modalState: true}),
    closeModal: () => set({modalState: false})
}));

export default useModalStore;