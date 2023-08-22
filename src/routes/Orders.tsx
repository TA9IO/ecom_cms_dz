
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
function Orders() {
  return (
    <div>
    <Link to='/' >
        <Button>Order now</Button>
    </Link>
    </div>
  )
}

export default Orders