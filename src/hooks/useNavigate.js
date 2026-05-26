import { createContext, useContext } from 'react'

const NavigateContext = createContext()

export const useNavigate = () => useContext(NavigateContext)

export default NavigateContext
