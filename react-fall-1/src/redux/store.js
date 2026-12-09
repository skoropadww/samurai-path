/**
 * LEGACY: самописный store до Redux.
 * Приложение его НЕ использует — рабочий store в redux-store.js.
 * Файл оставлен как учебный пример из курса.
 */
import { profileReducer } from './profile-reducer';
import { dialogsReducer } from './dialogs-reducer';
import { sidebarReducer } from './sidebar-reducer';

let store = {
    _state: {
        profilePage: {
          postsData: [
            { id: 1, massege: 'Hello, world!', likeCount: 10 },
            { id: 2, massege: 'Hi, how are you?', likeCount: 20 },
            { id: 3, massege: 'I am fine, thank you!', likeCount: 30 },
          ],
          newPostText: 'samurai-path-react',
        },
        dialogsPage: {
          dialogsData: [
            { id: 1, name: 'Dimuchka', avatar: 'https://i.pravatar.cc/150?img=11' },
            { id: 2, name: 'Vilat', avatar: 'https://i.pravatar.cc/150?img=12' },
            { id: 3, name: 'Lida', avatar: 'https://i.pravatar.cc/150?img=5' },
            { id: 4, name: 'Vasia', avatar: 'https://i.pravatar.cc/150?img=33' },
            { id: 5, name: 'Pasha', avatar: 'https://i.pravatar.cc/150?img=68' },
          ],
          messagesData: [
            { id: 1, message: 'Hello' },
            { id: 2, message: 'How are you?' },
            { id: 3, message: "I'm fine, thank you!" },
            { id: 4, message: 'What are you doing?' },
            { id: 5, message: "I'm doing nothing, you?" },
            { id: 6, message: "I'm doing nothing, you?" },
          ],
          newMessageText: 'Hello',
        },
        sidebar: {
          friends: [
            { id: 1, name: 'Andrew', avatar: 'https://i.pravatar.cc/150?img=3' },
            { id: 2, name: 'Sasha', avatar: 'https://i.pravatar.cc/150?img=20' },
            { id: 3, name: 'Sveta', avatar: 'https://i.pravatar.cc/150?img=9' },
          ],
        },
    },
    _callSubscriber() {
        console.log('State changed');
    },
    getState() {
        return this._state;
    },
    subscribe (callback) {
        this._callSubscriber = callback;  // заменяем функцию на callback
    },

    dispatch(action){
        this._state.profilePage = profileReducer(this._state.profilePage, action);
        this._state.dialogsPage = dialogsReducer(this._state.dialogsPage, action);
        this._state.sidebar = sidebarReducer(this._state.sidebar);

        this._callSubscriber(this._state);
    }

}

export default store;
window.store = store;
