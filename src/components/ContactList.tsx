import { useSelector } from 'react-redux'
import { RootState } from '../store'
import ContactItem from './ContactItem'
import ContactForm from './ContactForm'
import { useState } from 'react'
import { Contact } from '../store/slices/contactsSlice'

export default function ContactList() {
  const contacts = useSelector((state: RootState) => state.contacts.items)
  const [editData, setEditData] = useState<Contact | null>(null)

  return (
    <div>
      <h2>Lista de Contatos</h2>
      <ContactForm editContactData={editData || undefined} onFinish={() => setEditData(null)} />
      {contacts.map(contact => (
        <ContactItem key={contact.id} contact={contact} onEdit={setEditData} />
      ))}
    </div>
  )
}
