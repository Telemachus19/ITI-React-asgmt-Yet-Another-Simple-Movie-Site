import { Component } from 'react'

type MovieItem = {
    id: string
    original_title: string
    release_date?: string
}

type MoviesResponse = {
    data: MovieItem[]
}

type TaskState = {
    movies: MovieItem[]
    watched: Record<string, boolean>
    isLoading: boolean
}

class Task extends Component<object, TaskState> {
    state: TaskState = {
        movies: [],
        watched: {},
        isLoading: false,
    }

    componentDidMount(): void {
        console.log('componentDidMount called')
        this.fetchMovies()
    }

    shouldComponentUpdate(_nextProps: object, nextState: TaskState): boolean {
        console.log('shouldComponentUpdate called')
        return (
            nextState.movies !== this.state.movies ||
            nextState.watched !== this.state.watched ||
            nextState.isLoading !== this.state.isLoading
        )
    }

    componentDidUpdate(): void {
        console.log('componentDidUpdate called')
    }

    componentWillUnmount(): void {
        console.log('componentWillUnmount called')
    }

    private async fetchMovies(): Promise<void> {
        this.setState({ isLoading: true })
        const response = await fetch('https://jsonfakery.com/movies/paginated')
        const data = (await response.json()) as MoviesResponse

        this.setState({
            movies: data.data ?? [],
            isLoading: false,
        })
    }

    private toggleWatched = (movieId: string): void => {
        this.setState((current) => ({
            watched: {
                ...current.watched,
                [movieId]: !current.watched[movieId],
            },
        }))
    }

    render() {
        console.log('render called')
        const watchedCount = this.state.movies.filter((movie) => this.state.watched[movie.id]).length

        return (
            <section>
                <h2>Movie Tasks</h2>

                <p>
                    Watched: {watchedCount} / {this.state.movies.length}
                </p>

                {this.state.isLoading && <p>Loading...</p>}
                {!this.state.isLoading && this.state.movies.length === 0 && <p>No movies found.</p>}

                <ul>
                    {this.state.movies.map((movie) => {
                        const isWatched = Boolean(this.state.watched[movie.id])

                        return (
                            <li key={movie.id}>
                                <label>
                                    <input
                                        type='checkbox'
                                        checked={isWatched}
                                        onChange={() => this.toggleWatched(movie.id)}
                                    />{' '}
                                    {movie.original_title}
                                    {movie.release_date ? ` (${movie.release_date})` : ''}
                                </label>
                            </li>
                        )
                    })}
                </ul>
            </section>
        )
    }
}

export default Task