import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

function useTodos() {
    const [todos, setTodos] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [requestVersion, setRequestVersion] = useState(0)

    useEffect(() => {
        let active = true

        async function fetchTodos() {
            try {
                const { data, error: requestError } = await supabase
                    .from('todos')
                    .select('id, title, completed, created_at')
                    .order('created_at', { ascending: false })

                if (requestError) {
                    throw requestError
                }

                if (active) {
                    setTodos(data ?? [])
                }
            } catch {
                if (active) {
                    setError('할 일을 불러오지 못했어요. 다시 시도해주세요.')
                }
            } finally {
                if (active) {
                    setLoading(false)
                }
            }
        }

        fetchTodos()

        return () => {
            active = false
        }
    }, [requestVersion])

    function reload() {
        setLoading(true)
        setError('')
        setRequestVersion((previous) => previous + 1)
    }
    async function createTodo(title) {
        const { data, error: requestError } = await supabase
            .from('todos')
            .insert({ title, completed: false })
            .select('id, title, completed, created_at')
            .single()

        if (requestError) {
            throw requestError
        }

        setTodos((previousTodos) => [data, ...previousTodos])

        return data
    }
    async function updateTodo(id, changes) {
        const { data, error: requestError } = await supabase
            .from('todos')
            .update(changes)
            .eq('id', id)
            .select('id, title, completed, created_at')
            .single()

        if (requestError) {
            throw requestError
        }

        setTodos((previousTodos) =>
            previousTodos.map((todo) =>
                todo.id === id ? data : todo
            )
        )

        return data
    }
    async function deleteTodo(id) {
        const { data, error: requestError } = await supabase
            .from('todos')
            .delete()
            .eq('id', id)
            .select('id')
            .single()

        if (requestError) {
            throw requestError
        }

        setTodos((previousTodos) =>
            previousTodos.filter((todo) => todo.id !== data.id)
        )
    }
    return {
        todos,
        loading,
        error,
        reload,
        createTodo,
        updateTodo,
        deleteTodo,
    }
}

export default useTodos