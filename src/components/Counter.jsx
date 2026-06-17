import { useCounter } from '../Hooks/useCounter';

export default function Counter() {
    const { count, increment, decrement, reset } = useCounter();
    

    return (
        <>
            <div style={{ 
                display: 'flex',
                gap: '16px'
             }}>
                <button onClick={decrement}>Kurang</button>
                <p>Count: {count}</p>
                <button onClick={increment}>Tambah</button>
            </div>
            <div>
                <button onClick={reset}>Reset</button>
            </div>
        
        </>
    )
}

 