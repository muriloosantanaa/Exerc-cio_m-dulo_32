import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Contact {
  id: string
  nome: string
  email: string
  telefone: string
}

interface ContactsState {
  items: Contact[]
}

const initialState: ContactsState = {
  items: []
}

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact(state, action: PayloadAction<Contact>) {
      state.items.push(action.payload)
    },
    removeContact(state, action: PayloadAction<string>) {
      state.items = state.items.filter(contact => contact.id !== action.payload)
    },
    editContact(state, action: PayloadAction<Contact>) {
      const index = state.items.findIndex(c => c.id === action.payload.id)
      if (index >= 0) {
        state.items[index] = action.payload
      }
    }
  }
})

export const { addContact, removeContact, editContact } = contactsSlice.actions
export default contactsSlice.reducer
