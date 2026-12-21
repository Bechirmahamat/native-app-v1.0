import { Link, useLocalSearchParams } from 'expo-router'
import { Text, View } from 'react-native'

const SubciptionsDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>()
  return (
    <View>
      <Text>SubciptionsDetails id: {id}</Text>
      <Link href='/subscriptions'>Back to Subscriptions</Link>
    </View>
  )
}

export default SubciptionsDetails
