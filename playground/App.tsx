import { useState } from 'react'
import { Badge, Button, Card, Input, Modal, Switch } from '../src/build-entry'
import type { BadgeVariant, ButtonVariant } from '../src/build-entry'

const buttonVariants: ButtonVariant[] = ['primary', 'secondary', 'outline', 'ghost', 'danger']
const badgeVariants: BadgeVariant[] = ['neutral', 'primary', 'success', 'warning', 'danger']

export function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [notifications, setNotifications] = useState(true)

  const emailError = email && !email.includes('@') ? 'Введите корректный email' : undefined

  const save = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      setIsModalOpen(false)
    }, 1200)
  }

  return (
    <main style={{ maxWidth: 880, margin: '40px auto', padding: '0 24px', display: 'grid', gap: 24, fontFamily: 'system-ui' }}>
      <h1 style={{ margin: 0 }}>zhyldyz7-ui-kit</h1>

      <Card title="Button" description="Варианты, размеры, disabled и loading">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {buttonVariants.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 12, flexWrap: 'wrap' }}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
          <Button loading>Loading</Button>
        </div>
      </Card>

      <Card title="Input" description="default, error, disabled, controlled">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Input label="Имя" placeholder="Введите имя" fullWidth />
          <Input
            label="Email (controlled)"
            placeholder="name@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={emailError}
            hint="Мы не отправляем спам"
            fullWidth
          />
          <Input label="С ошибкой" defaultValue="abc" error="Минимум 5 символов" fullWidth />
          <Input label="Disabled" placeholder="Недоступно" disabled fullWidth />
        </div>
      </Card>

      <Card title="Badge и Switch">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {badgeVariants.map((variant) => (
            <Badge key={variant} variant={variant} dot>
              {variant}
            </Badge>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 24, marginTop: 16 }}>
          <Switch label="Уведомления" checked={notifications} onCheckedChange={setNotifications} />
          <Switch label="Disabled" disabled />
        </div>
      </Card>

      <Card
        title="Modal"
        description="Закрывается по Esc, по клику на фон и по крестику"
        extra={<Badge variant="primary">new</Badge>}
        footer={<Button onClick={() => setIsModalOpen(true)}>Открыть модалку</Button>}
      >
        Нажмите кнопку ниже.
      </Card>

      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Редактировать профиль"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Отмена
            </Button>
            <Button loading={isSaving} onClick={save}>
              Сохранить
            </Button>
          </>
        }
      >
        <Input label="Имя" placeholder="Жылдыз" fullWidth />
      </Modal>
    </main>
  )
}
