import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import { Outlet } from 'react-router-dom'

function Dashboard() {
  return (
    <div>
    <Link to='/dashboard/orders' >
        <Button>go to orders</Button>
    </Link>
    <div className=' border-4 border-red-700 border-solid' >

    <Outlet/>
    </div>
    </div>
  )
}

export default Dashboard