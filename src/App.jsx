import { use } from "react"
import { ChecklistsWrapper } from "./components/ChecklistsWrapper"
import { Container } from "./components/Container"
import { Dialog } from "./components/Dialog"
import { FabButton } from "./components/FabButton"
import { Footer } from "./components/Footer"
import { Header } from "./components/Header"
import { Heading } from "./components/Heading"
import { IconPlus, IconSchool } from "./components/icons"
import { ToDoForm } from "./components/ToDoForm"
import ToDoContext from "./context/ToDoContext"
import { ToDoGroup } from "./components/ToDoGroup"
import { EmptyState } from "./components/EmptyState"

function App() {
  const {
    todos,
    selectedTodo,
    showDialog,
    addTodo,
    editTodo,
    openToDoFormDialog,
    closeToDoFormDialog
  } = use(ToDoContext);

  const handleFormSubmit = (formData) => {
    if (selectedTodo) {
      editTodo(formData);
    } else {
      addTodo(formData);
    }

    closeToDoFormDialog();
  }

  return (
    <main>
      <Container>
        <Header>
          <Heading>
            <IconSchool /> Plano de estudos
          </Heading>
        </Header>

        <ChecklistsWrapper>
          <ToDoGroup todos={todos.filter(t => !t.completed)} heading={'Para estudar'} />
          
          {todos.length == 0 && <EmptyState />}

          <ToDoGroup todos={todos.filter(t => t.completed)} heading={'Concluído'} />
          
          <Footer>
            <Dialog isOpen={showDialog} onClose={closeToDoFormDialog}>
              <ToDoForm
                defaultValue={selectedTodo?.description}
                onSubmit={handleFormSubmit}
              />
            </Dialog>
            <FabButton onClick={() => openToDoFormDialog()}>
              <IconPlus />
            </FabButton>
          </Footer>
        </ChecklistsWrapper>
      </Container>
    </main>
  )
}

export default App
