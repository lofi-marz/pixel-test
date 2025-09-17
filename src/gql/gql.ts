/* eslint-disable */
import * as types from './graphql';



/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  fragment Task on Task {\n    title\n    is_active\n    is_suspended\n    xxx\n    reminders\n    suspended_reason\n    type\n    categories {\n      title\n      _id\n      category {\n        title\n        colour\n        icon\n        task_types {\n          title\n          synonyms\n          _id\n          updatedAt\n          createdAt\n        }\n        parent {\n          title\n          colour\n          icon\n          _id\n          updatedAt\n          createdAt\n        }\n        ancestors {\n          _id\n          title\n        }\n        _id\n        updatedAt\n        createdAt\n        children {\n          title\n          colour\n          icon\n          _id\n          updatedAt\n          createdAt\n        }\n      }\n    }\n    user_id {\n      first_name\n      last_name\n      _id\n    }\n    visible_from\n    start_date\n    end_date\n    distance\n    location {\n      type\n      coordinates\n      term\n      place_id\n    }\n    addressInput {\n      place_id\n      term\n      town\n    }\n    duration {\n      value\n      unit\n    }\n    is_remote\n    images\n    status\n    payment_terms_accepted\n    description\n    number_of_offers\n    number_of_likes\n    accepted_offer_id\n    _id\n    updatedAt\n    createdAt\n    latestOffers {\n      _id\n      offers {\n        payment_method\n        user {\n          first_name\n          last_name\n          pushKey\n          email\n          is_profile_complete\n          is_email_verified\n          profile_picture\n          goal\n          tasker_review_count\n          tasker_review_average\n          asker_review_count\n          asker_review_average\n          profile_description\n          dob\n          saved_task_messages\n          liked_tasks\n          roles\n          token\n          username\n          gender\n          tokenExpiry\n          reset_token\n          has_password\n          is_admin\n          phone\n          is_active\n          notification_preferences\n          notifications_sent\n          _id\n          updatedAt\n          createdAt\n          number_of_asker_tasks\n          number_of_tasker_tasks\n        }\n        task\n        why_me\n        save_why_me\n        is_anonymous\n        description\n        images\n        value\n        value_type\n        is_accepted\n        is_withdrawn\n        withdrawal_reason\n        is_rejected\n        exchange_method\n        swap_summary\n        swap_task_id\n        _id\n        updatedAt\n        createdAt\n      }\n    }\n    reports {\n      user\n      task\n      message\n      type\n      _id\n      updatedAt\n      createdAt\n    }\n    time_left\n    human_friendly_end_date\n  }\n": typeof types.TaskFragmentDoc,
    "\n  fragment User on User {\n    _id\n    email\n    first_name\n    last_name\n    token\n  }\n": typeof types.UserFragmentDoc,
    "\n  fragment PermissionFragment on Permission {\n    _id\n    code\n    createdAt\n    description\n    title\n    updatedAt\n  }\n": typeof types.PermissionFragmentFragmentDoc,
    "\n  mutation TaskEdit(\n    $record: UpdateOneTaskInput!\n    $filter: FilterUpdateOneTaskInput\n  ) {\n    taskEdit(record: $record, filter: $filter) {\n      user_id {\n        _id\n      }\n    }\n  }\n": typeof types.TaskEditDocument,
    "\n  mutation Login($email: String!, $password: String!) {\n    login(email: $email, password: $password) {\n      unReadMessages\n      user {\n        ...User\n      }\n    }\n  }\n": typeof types.LoginDocument,
    "\n  mutation VerifyCode($code: String, $email: String) {\n    verifyCode(code: $code, email: $email) {\n      code\n      success\n    }\n  }\n": typeof types.VerifyCodeDocument,
    "\n  query TaskList($filter: FilterFindManyTaskInput, $skip: Int, $limit: Int) {\n    taskList(filter: $filter, skip: $skip, limit: $limit) {\n      ...Task\n    }\n  }\n": typeof types.TaskListDocument,
    "\n  query GetUserTasks($userId: ID) {\n    getUserTasks(user_id: $userId) {\n      ...Task\n    }\n  }\n": typeof types.GetUserTasksDocument,
    "\n  query CheckEmailExists($email: String) {\n    checkEmailExists(email: $email) {\n      _id\n    }\n  }\n": typeof types.CheckEmailExistsDocument,
    "\n  query CurrentUser {\n    currentUser {\n      user {\n        ...User\n      }\n    }\n  }\n": typeof types.CurrentUserDocument,
};
const documents: Documents = {
    "\n  fragment Task on Task {\n    title\n    is_active\n    is_suspended\n    xxx\n    reminders\n    suspended_reason\n    type\n    categories {\n      title\n      _id\n      category {\n        title\n        colour\n        icon\n        task_types {\n          title\n          synonyms\n          _id\n          updatedAt\n          createdAt\n        }\n        parent {\n          title\n          colour\n          icon\n          _id\n          updatedAt\n          createdAt\n        }\n        ancestors {\n          _id\n          title\n        }\n        _id\n        updatedAt\n        createdAt\n        children {\n          title\n          colour\n          icon\n          _id\n          updatedAt\n          createdAt\n        }\n      }\n    }\n    user_id {\n      first_name\n      last_name\n      _id\n    }\n    visible_from\n    start_date\n    end_date\n    distance\n    location {\n      type\n      coordinates\n      term\n      place_id\n    }\n    addressInput {\n      place_id\n      term\n      town\n    }\n    duration {\n      value\n      unit\n    }\n    is_remote\n    images\n    status\n    payment_terms_accepted\n    description\n    number_of_offers\n    number_of_likes\n    accepted_offer_id\n    _id\n    updatedAt\n    createdAt\n    latestOffers {\n      _id\n      offers {\n        payment_method\n        user {\n          first_name\n          last_name\n          pushKey\n          email\n          is_profile_complete\n          is_email_verified\n          profile_picture\n          goal\n          tasker_review_count\n          tasker_review_average\n          asker_review_count\n          asker_review_average\n          profile_description\n          dob\n          saved_task_messages\n          liked_tasks\n          roles\n          token\n          username\n          gender\n          tokenExpiry\n          reset_token\n          has_password\n          is_admin\n          phone\n          is_active\n          notification_preferences\n          notifications_sent\n          _id\n          updatedAt\n          createdAt\n          number_of_asker_tasks\n          number_of_tasker_tasks\n        }\n        task\n        why_me\n        save_why_me\n        is_anonymous\n        description\n        images\n        value\n        value_type\n        is_accepted\n        is_withdrawn\n        withdrawal_reason\n        is_rejected\n        exchange_method\n        swap_summary\n        swap_task_id\n        _id\n        updatedAt\n        createdAt\n      }\n    }\n    reports {\n      user\n      task\n      message\n      type\n      _id\n      updatedAt\n      createdAt\n    }\n    time_left\n    human_friendly_end_date\n  }\n": types.TaskFragmentDoc,
    "\n  fragment User on User {\n    _id\n    email\n    first_name\n    last_name\n    token\n  }\n": types.UserFragmentDoc,
    "\n  fragment PermissionFragment on Permission {\n    _id\n    code\n    createdAt\n    description\n    title\n    updatedAt\n  }\n": types.PermissionFragmentFragmentDoc,
    "\n  mutation TaskEdit(\n    $record: UpdateOneTaskInput!\n    $filter: FilterUpdateOneTaskInput\n  ) {\n    taskEdit(record: $record, filter: $filter) {\n      user_id {\n        _id\n      }\n    }\n  }\n": types.TaskEditDocument,
    "\n  mutation Login($email: String!, $password: String!) {\n    login(email: $email, password: $password) {\n      unReadMessages\n      user {\n        ...User\n      }\n    }\n  }\n": types.LoginDocument,
    "\n  mutation VerifyCode($code: String, $email: String) {\n    verifyCode(code: $code, email: $email) {\n      code\n      success\n    }\n  }\n": types.VerifyCodeDocument,
    "\n  query TaskList($filter: FilterFindManyTaskInput, $skip: Int, $limit: Int) {\n    taskList(filter: $filter, skip: $skip, limit: $limit) {\n      ...Task\n    }\n  }\n": types.TaskListDocument,
    "\n  query GetUserTasks($userId: ID) {\n    getUserTasks(user_id: $userId) {\n      ...Task\n    }\n  }\n": types.GetUserTasksDocument,
    "\n  query CheckEmailExists($email: String) {\n    checkEmailExists(email: $email) {\n      _id\n    }\n  }\n": types.CheckEmailExistsDocument,
    "\n  query CurrentUser {\n    currentUser {\n      user {\n        ...User\n      }\n    }\n  }\n": types.CurrentUserDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment Task on Task {\n    title\n    is_active\n    is_suspended\n    xxx\n    reminders\n    suspended_reason\n    type\n    categories {\n      title\n      _id\n      category {\n        title\n        colour\n        icon\n        task_types {\n          title\n          synonyms\n          _id\n          updatedAt\n          createdAt\n        }\n        parent {\n          title\n          colour\n          icon\n          _id\n          updatedAt\n          createdAt\n        }\n        ancestors {\n          _id\n          title\n        }\n        _id\n        updatedAt\n        createdAt\n        children {\n          title\n          colour\n          icon\n          _id\n          updatedAt\n          createdAt\n        }\n      }\n    }\n    user_id {\n      first_name\n      last_name\n      _id\n    }\n    visible_from\n    start_date\n    end_date\n    distance\n    location {\n      type\n      coordinates\n      term\n      place_id\n    }\n    addressInput {\n      place_id\n      term\n      town\n    }\n    duration {\n      value\n      unit\n    }\n    is_remote\n    images\n    status\n    payment_terms_accepted\n    description\n    number_of_offers\n    number_of_likes\n    accepted_offer_id\n    _id\n    updatedAt\n    createdAt\n    latestOffers {\n      _id\n      offers {\n        payment_method\n        user {\n          first_name\n          last_name\n          pushKey\n          email\n          is_profile_complete\n          is_email_verified\n          profile_picture\n          goal\n          tasker_review_count\n          tasker_review_average\n          asker_review_count\n          asker_review_average\n          profile_description\n          dob\n          saved_task_messages\n          liked_tasks\n          roles\n          token\n          username\n          gender\n          tokenExpiry\n          reset_token\n          has_password\n          is_admin\n          phone\n          is_active\n          notification_preferences\n          notifications_sent\n          _id\n          updatedAt\n          createdAt\n          number_of_asker_tasks\n          number_of_tasker_tasks\n        }\n        task\n        why_me\n        save_why_me\n        is_anonymous\n        description\n        images\n        value\n        value_type\n        is_accepted\n        is_withdrawn\n        withdrawal_reason\n        is_rejected\n        exchange_method\n        swap_summary\n        swap_task_id\n        _id\n        updatedAt\n        createdAt\n      }\n    }\n    reports {\n      user\n      task\n      message\n      type\n      _id\n      updatedAt\n      createdAt\n    }\n    time_left\n    human_friendly_end_date\n  }\n"): typeof import('./graphql').TaskFragmentDoc;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment User on User {\n    _id\n    email\n    first_name\n    last_name\n    token\n  }\n"): typeof import('./graphql').UserFragmentDoc;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment PermissionFragment on Permission {\n    _id\n    code\n    createdAt\n    description\n    title\n    updatedAt\n  }\n"): typeof import('./graphql').PermissionFragmentFragmentDoc;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation TaskEdit(\n    $record: UpdateOneTaskInput!\n    $filter: FilterUpdateOneTaskInput\n  ) {\n    taskEdit(record: $record, filter: $filter) {\n      user_id {\n        _id\n      }\n    }\n  }\n"): typeof import('./graphql').TaskEditDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation Login($email: String!, $password: String!) {\n    login(email: $email, password: $password) {\n      unReadMessages\n      user {\n        ...User\n      }\n    }\n  }\n"): typeof import('./graphql').LoginDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation VerifyCode($code: String, $email: String) {\n    verifyCode(code: $code, email: $email) {\n      code\n      success\n    }\n  }\n"): typeof import('./graphql').VerifyCodeDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query TaskList($filter: FilterFindManyTaskInput, $skip: Int, $limit: Int) {\n    taskList(filter: $filter, skip: $skip, limit: $limit) {\n      ...Task\n    }\n  }\n"): typeof import('./graphql').TaskListDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetUserTasks($userId: ID) {\n    getUserTasks(user_id: $userId) {\n      ...Task\n    }\n  }\n"): typeof import('./graphql').GetUserTasksDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CheckEmailExists($email: String) {\n    checkEmailExists(email: $email) {\n      _id\n    }\n  }\n"): typeof import('./graphql').CheckEmailExistsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CurrentUser {\n    currentUser {\n      user {\n        ...User\n      }\n    }\n  }\n"): typeof import('./graphql').CurrentUserDocument;


export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}
