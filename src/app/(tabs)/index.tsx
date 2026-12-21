import dayjs from 'dayjs'
import { styled } from 'nativewind'
import { useState } from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context'
import ListHeading from '../../../components/ListHeading'
import SubcriptionCard from '../../../components/SubcriptionCard'
import UpComingSubcriptionCard from '../../../components/UpComingSubcriptionCard'
import {
  HOME_BALANCE,
  HOME_SUBSCRIPTIONS,
  HOME_USER,
  UPCOMING_SUBSCRIPTIONS,
} from '../../../constants/data'
import { icons } from '../../../constants/icons'
import images from '../../../constants/images'
import { formatCurrency } from '../../../lib/utils'
const SafeAreaView = styled(RNSafeAreaView)
export default function Index() {
  const [expendedSubcriptionId, setExpendedSubcriptionId] = useState<
    string | null
  >(null)
  return (
    <SafeAreaView className='flex-1 bg-background p-5'>
      <FlatList
        data={HOME_SUBSCRIPTIONS}
        ListHeaderComponent={() => (
          <>
            <View className='home-header  '>
              <View className='home-user'>
                <Image source={images.avatar} className='home-avatar' />
                <Text className='home-user-name'>{HOME_USER.name}</Text>
              </View>
              <Image source={icons.add} className='home-add-icon' />
            </View>
            {/*  */}

            <View className='home-balance-card'>
              <Text className='home-balance-label'>Balance</Text>
              <View className='Home-balance-row'>
                <Text className='home-balance-amount'>
                  {formatCurrency(HOME_BALANCE.amount)}
                </Text>
                <Text className='home-balance-date'>
                  {dayjs(HOME_BALANCE.nextRenewalDate).format('MMM/DD')}
                </Text>
              </View>
            </View>
            {/*  */}

            <View className='mb-5'>
              <ListHeading title='Upcoming' />
              <FlatList
                ListHeaderComponent={<View className='h-4'></View>}
                data={UPCOMING_SUBSCRIPTIONS}
                renderItem={({ item }) => <UpComingSubcriptionCard {...item} />}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                ListEmptyComponent={
                  <Text className='home-empty-state'>
                    No upcoming renewals yet.
                  </Text>
                }
              />
            </View>

            {/* list heading */}

            <ListHeading title='AllSubscriptions' />
          </>
        )}
        keyExtractor={(key) => key.id}
        extraData={expendedSubcriptionId}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => (
          <View className='home-separator h-4'></View>
        )}
        ListEmptyComponent={() => (
          <Text className='home-empty-state'>No subscriptions yet.</Text>
        )}
        contentContainerClassName='pb-30'
        renderItem={({ item }) => (
          <SubcriptionCard
            {...item}
            expanded={expendedSubcriptionId === item.id}
            onPress={() =>
              setExpendedSubcriptionId((currentId) =>
                currentId === item.id ? null : item.id,
              )
            }
          />
        )}
      />
    </SafeAreaView>
  )
}
