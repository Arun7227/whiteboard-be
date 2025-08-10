// const RabbitMQPublishers = {
//   JOINED_SESSION: 'joined_session',
//   LEFT_SESSION: 'left_session',
//   SAVE_TEMP_WORK: 'save_temp_work',
//   SUBMIT_FINAL_WORK: 'submit_final_work',
//   UPDATE_CANVAS_STATE: 'update_canvas_state',
//   GRANT_DRAW_PERMISSION: 'grant_draw_permission',
//   REVOKE_DRAW_PERMISSION: 'revoke_draw_permission',
//   ARCHIVE_SESSION: 'archive_session',
//   CLEANUP_SESSION_CACHE: 'cleanup_session_cache',
// };
export const mqServices={
ATTENDANCE:{
    name:"attendance",
    queue_name:"attendance_queue",
    patterns:{
       markUserJoined:'mark_user_joined',
       markUserLeft:"mark_user_left"
    }
},
SUBMISSION:{
    name:"submission",
    queue_name:"submission_queue",
    patterns:{
       submitAnswer:'submit_answer',
       saveTempWork:"save_temp_work",
       endSession:"endSession"
    }
},
CANVA:{
    name:"canva",
    queue_name:"canva_queue",
     patterns:{
       canvaDrawUpdate:'canva_draw_update'
    }
},
}
export const emitPatterns={

}

export const MQURL='amqp://localhost:5672'
