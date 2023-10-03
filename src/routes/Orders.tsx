
import { selectCurrentToken, selectCurrentUser } from '@/app/features/auth/authSlice';
import { Button } from "@/components/ui/button";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
function Orders() {
  const user = useSelector(selectCurrentUser)
  const access_token = useSelector(selectCurrentToken).slice(0,10)
  
  return (
    <div>
      <Link to='/' >
        <Button>Order now</Button>
<br />
        {JSON.stringify(
          { user }
        )}
        {JSON.stringify(
          { access_token }
        )}
      </Link>
    </div>
  )
}

export default Orders