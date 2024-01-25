import logger from '../log/logger';

export const callSubscribers = async function callSubscribers(
  subscribers,
  eventData
) {
  const promises = subscribers.map((subscriber) => new Promise((resolve) => {
      setTimeout(async () => {
        try {
          await subscriber(eventData);
        } catch (error) {
          logger.log('error', `Error executing subscriber function: ${error}`);
        }
        resolve();
      }, 0);
    }));

  await Promise.all(promises);
};
