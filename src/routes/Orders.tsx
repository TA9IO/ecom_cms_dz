// import { selectCurrentToken, selectCurrentUser } from '@/app/features/auth/authSlice';
import { Button } from "@/components/ui/button";
// import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useGetStoresQuery } from '@/app/features/stores/storeApiSlice';
function Orders() {
  // const user = useSelector(selectCurrentUser)
  // const access_token = useSelector(selectCurrentToken).slice(0, 10)
  const { data, error, isLoading } = useGetStoresQuery("")
  return (
    <div>
      {
        isLoading ? <h1>Loading...</h1> : JSON.stringify(data)

      }
      {
        JSON.stringify(error)
      }
      <Link to='/' >
        <Button>Order now</Button>
      </Link>
    </div>
  )
}

export default Orders