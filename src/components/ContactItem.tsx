import styled from 'styled-components'
import { useDispatch } from 'react-redux'
import { removeContact, Contact } from '../store/slices/contactsSlice'

const Item = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px;
  border: 1px solid #ccc;
  margin-bottom: 5px;
`

const Button = styled.button`
  margin-left: 5px;
  cursor: pointer;
`

interface Props {
  contact: Contact
  onEdit: (contact: Contact) => void
}

export default function ContactItem({ contact, onEdit }: Props) {
  const dispatch = useDispatch()

  return (
    <Item>
      <div>
        <strong>{contact.nome}</strong> | {contact.email} | {contact.telefone}
      </div>
      <div>
        <Button onClick={() => onEdit(contact)}>Editar</Button>
        <Button onClick={() => dispatch(removeContact(contact.id))}>Remover</Button>
      </div>
    </Item>
  )
}
