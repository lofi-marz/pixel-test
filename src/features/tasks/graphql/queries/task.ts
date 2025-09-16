import { graphql } from "@/gql";

export const getPublicTasksQuery = graphql(`
  query TaskList($skip: Int, $limit: Int) {
    taskList(skip: $skip, limit: $limit) {
      title
      is_active
      is_suspended
      xxx
      reminders
      suspended_reason
      type
      categories {
        title
        _id
        category {
          title
          colour
          icon
          task_types {
            title
            synonyms
            _id
            updatedAt
            createdAt
          }
          parent {
            title
            colour
            icon
            _id
            updatedAt
            createdAt
          }
          ancestors {
            _id
            title
          }
          _id
          updatedAt
          createdAt
          children {
            title
            colour
            icon
            _id
            updatedAt
            createdAt
          }
        }
      }
      user_id {
        first_name
        last_name
        pushKey
        email
        is_profile_complete
        is_email_verified
        profile_picture
        goal
        tasker_review_count
        tasker_review_average
        asker_review_count
        asker_review_average
        profile_description
        dob
        addressInput {
          place_id
          term
          town
        }
        location {
          type
          coordinates
        }
        saved_locations {
          lat
          lng
          place_id
          text
          _id
        }
        saved_task_messages
        liked_tasks
        skills {
          title
          _id
          updatedAt
          createdAt
        }
        roles
        token
        username
        gender
        tokenExpiry
        reset_token
        has_password
        permission_role {
          title
          permissions {
            title
            description
            code
            _id
            updatedAt
            createdAt
          }
          _id
          updatedAt
          createdAt
        }
        is_admin
        phone
        is_active
        notification_preferences
        notifications_sent
        reviewScores {
          asker {
            total
            average
          }
          tasker {
            total
            average
          }
          overall {
            total
            average
          }
        }
        privacySettings {
          access_info
          personalised_ads
          use_geolocation
          link_devices
          manage_cookies
          _id
        }
        _id
        updatedAt
        createdAt
        number_of_asker_tasks
        number_of_tasker_tasks
      }
      visible_from
      start_date
      end_date
      distance
      location {
        type
        coordinates
        term
        place_id
      }
      addressInput {
        place_id
        term
        town
      }
      duration {
        value
        unit
      }
      is_remote
      images
      status
      payment_terms_accepted
      description
      number_of_offers
      number_of_likes
      accepted_offer_id
      _id
      updatedAt
      createdAt
      latestOffers {
        _id
        offers {
          payment_method
          user {
            first_name
            last_name
            pushKey
            email
            is_profile_complete
            is_email_verified
            profile_picture
            goal
            tasker_review_count
            tasker_review_average
            asker_review_count
            asker_review_average
            profile_description
            dob
            saved_task_messages
            liked_tasks
            roles
            token
            username
            gender
            tokenExpiry
            reset_token
            has_password
            is_admin
            phone
            is_active
            notification_preferences
            notifications_sent
            _id
            updatedAt
            createdAt
            number_of_asker_tasks
            number_of_tasker_tasks
          }
          task
          why_me
          save_why_me
          is_anonymous
          description
          images
          value
          value_type
          is_accepted
          is_withdrawn
          withdrawal_reason
          is_rejected
          exchange_method
          swap_summary
          swap_task_id
          _id
          updatedAt
          createdAt
        }
      }
      reports {
        user
        task
        message
        type
        _id
        updatedAt
        createdAt
      }
      time_left
      human_friendly_end_date
    }
  }
`);
