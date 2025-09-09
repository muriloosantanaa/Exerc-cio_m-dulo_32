import { useState } from 'react'
import { useDispatch } from 'react-redux'
import styled from 'styled-components'
import { addContact, editContact, Contact } from '../store/slices/contactsSlice'
import { v4 as uuidv4 } from 'uuid'

interface Props {
  editContactData?: Contact
  onFinish?: () => void
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
`

const Input = styled.input`
  padding: 8px;
  font-size: 16px;
`

const Button = styled.button`
  padding: 8px;
  font-size: 16px;
  background-color: teal;
  color: white;
  border: none;
  cursor: pointer;
`

export default function ContactForm({ editContactData, onFinish }: Props) {
  const dispatch = useDispatch()
  const [nome, setNome] = useState(editContactData?.nome || '')
  const [email, setEmail] = useState(editContactData?.email || '')
  const [telefone, setTelefone] = useState(editContactData?.telefone || '')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!nome || !email || !telefone) return

    const contact: Contact = {
      id: editContactData?.id || uuidv4(),
      nome,
      email,
      telefone
    }

    if (editContactData) {
      dispatch(editContact(contact))
      onFinish && onFinish()
    } else {
      dispatch(addContact(contact))
    }

    setNome('')
    setEmail('')
    setTelefone('')
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Input placeholder="Nome completo" value={nome} onChange={e => setNome(e.target.value)} />
      <Input placeholder="E-mail" value={email} onChange={e => setEmail(e.target.value)} />
      <Input placeholder="Telefone" value={telefone} onChange={e => setTelefone(e.target.value)} />
      <Button type="submit">{editContactData ? 'Editar' : 'Adicionar'}</Button>
    </Form>
  )
}
