import { useState } from 'react'

import CreateOrEditQuizContainer from '~/containers/my-quizzes/create-or-edit-quiz-container/CreateOrEditQuizContainer'
import { Question } from '~/types'

const CreateOrEditQuiz = () => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [questions, setQuestions] = useState<Question[]>([])
  const [category, setCategory] = useState<string | null>(null)

  return (
    <CreateOrEditQuizContainer
      category={category}
      description={description}
      questions={questions}
      setCategory={setCategory}
      setDescription={setDescription}
      setQuestions={setQuestions}
      setTitle={setTitle}
      title={title}
    />
  )
}

export default CreateOrEditQuiz
