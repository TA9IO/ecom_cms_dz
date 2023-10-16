// import { selectCurrentToken, selectCurrentUser } from '@/app/features/auth/authSlice';
import { Button } from "@/components/ui/button";
// import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";
import { getSelectedStore, selectStoreData } from "@/app/features/stores/storeSlice";
function Orders() {
  // const user = useSelector(selectCurrentUser)
  // const access_token = useSelector(selectCurrentToken).slice(0, 10)
  const stores = useAppSelector(selectStoreData);
  const selectedStore = useAppSelector(getSelectedStore);
  
  
  return (
    <div>
      {JSON.stringify(stores)}
      <br />
      ----------------
      <br />
      {JSON.stringify(selectedStore)}
      <br />
      ----------------
      <br />
      <Link to='/' >
        <Button>Order now</Button>
      </Link>
    </div>
  )
}

export default Orders